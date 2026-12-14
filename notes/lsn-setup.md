# Setting Up La Suite Numérique (LSN) Drive with `gas-fakes`

This guide combines local **La Suite Numérique Drive** (`suitenumerique/drive`) setup on macOS, Keycloak 26 OAuth 2.0 `client_credentials` + RFC 8693 token exchange user impersonation, and configuring/authenticating `gas-fakes` via the CLI and `.env`. Assume you are installing a vanilla implementation of lsn from their [drive repo](https://github.com/suitenumerique/drive), running on docker with their supplied RustFS as the document store. If you have your object store on AWS gas-fakes should also be able to support that, although I haven't tested that configuration yet. 

---

## Architecture Overview

1. **Local LSN Drive Stack:** Runs the web UI, Django/DRF backend API (`:8071`), Keycloak OIDC/token-exchange server (`:8083`), RustFS S3-compatible object storage (`:9000` / `:9001`), and PostgreSQL databases.
2. **`gas-fakes` (OAuth Client):** Holds `LSN_SERVICE_ACCOUNT_CLIENT_SECRET`, obtains a service-account token via `client_credentials`, optionally exchanges it for a target user (`LSN_SUBJECT`) via RFC 8693 token exchange, and sends the resulting Bearer token to LSN Drive.
3. **Drive Resource Server:** Uses its own OIDC resource-server configuration (`OIDC_RS_CLIENT_ID=drive`) to validate tokens against Keycloak and match `sub` against Drive's `User` table.

---

## Step 1: Install & Run LSN Drive Locally on macOS

### Prerequisites

- **Docker Desktop** (or **OrbStack** / **Colima**) running.
- **Git** and **GNU Make** (Xcode Command Line Tools: `xcode-select --install`).
- **Node.js 18+** (Node 22+ recommended).
- Available ports:
  - `3000` — Drive Web UI
  - `8071` — Backend API & Django Admin
  - `8083` — Keycloak / Auth Proxy
  - `8080` — Keycloak Direct Admin
  - `9000` / `9001` — RustFS (S3 Object Storage & Console)
  - `1081` — Mailcatcher

### Clone & Bootstrap with `DOCKER_USER=1000:1000`

On macOS, `make` defaults to UID/GID `501:20`, which does not exist in the Linux container's `/etc/passwd` and can cause `yarn` to fail with `EACCES: permission denied, open '/.yarnrc'`. Always pass `DOCKER_USER=1000:1000` **after** the `make` target:

```bash
git clone https://github.com/suitenumerique/drive.git
cd drive
make bootstrap DOCKER_USER=1000:1000
```

### Enable Keycloak V1 Token Exchange & Drive OIDC Resource Server

#### In **`compose.yaml`**, update the `keycloak` service command so V1 token exchange and fine-grained permissions are enabled:

   ```yaml
   keycloak:
     image: quay.io/keycloak/keycloak:26.3.2
     volumes:
       - ./docker/auth/realm.json:/opt/keycloak/data/import/realm.json
     command:
       - start-dev
       - --features=token-exchange,admin-fine-grained-authz:v1
       - --import-realm
       - --proxy=edge
       - --hostname=http://localhost:8083
       - --hostname-strict=false
       - --health-enabled=true
       - --metrics-enabled=true
   ```

#### In **`env.d/development/common`** (no `.env` extension):

I had to mak a few changes to the LSN environment as a number of required services were not open by default. These were the changes I made to get full access to auth impersonation and the required Drive functions.

```env

   # Resource Server Backend
OIDC_OP_URL=http://localhost:8083/realms/drive
OIDC_OP_INTROSPECTION_ENDPOINT = http://nginx:8083/realms/drive/protocol/openid-connect/token/introspect
OIDC_RESOURCE_SERVER_ENABLED=True
OIDC_RS_CLIENT_ID=drive
OIDC_RS_CLIENT_SECRET=ThisIsAnExampleKeyForDevPurposeOnly
OIDC_RS_AUDIENCE_CLAIM="client_id"  # The claim used to identify the audience
OIDC_RS_ALLOWED_AUDIENCES="drive"

# this is required to be able to do stuff with the drive API
  EXTERNAL_API={"items":{"enabled":True,"actions":["list","retrieve","create","update","partial_update","destroy","children","upload_ended","move","restore","trashbin","hard_delete","tree","breadcrumb","link_configuration","favorite","media_auth","wopi","convert","favorite_list","recents","deletion_info","search","batch_share","unlock","restrict","leave","download","export","duplicate"]},"item_access":{"enabled":True,"actions":["list","retrieve","create","update","partial_update","destroy"]},"item_invitation":{"enabled":True,"actions":["list","retrieve","create","update","partial_update","destroy"]},"users":{"enabled":True,"actions":["get_me","list"]}}

```

#### Start or recreate the stack:

   ```bash
   make run DOCKER_USER=1000:1000
   ```

#### Verify the environment variables inside `app-dev`:

   ```bash
   docker compose exec app-dev env | grep -E "OIDC_RESOURCE_SERVER_ENABLED|OIDC_RS_ALLOWED_AUDIENCES"
   ```

---

## Step 2: Configure Service Account & Impersonation in Keycloak

Open `http://localhost:8083/admin` (`admin` / `admin`) and switch the realm dropdown from `master` to **`drive`**. The UI is a little fiddly. You have to make multiple changes in multiple places to enable the service account, impoersonation and add an associated user. For those more familiar with LSN than me, there may be a less cumbersone way - if so then feel free to make a pr for this docs.

### Create `drive-service-account`

1. Go to **Clients** → **Create client**:
   - **Client type:** `OpenID Connect`
   - **Client ID:** `drive-service-account`
   - **Client authentication:** **On**
   - **Service accounts roles:** Checked (uncheck *Standard flow* and *Direct access grants*)
2. Save the client, copy its secret from **Credentials**, and open **Service accounts roles**:
   - Assign **`realm-management` → `impersonation`** (and `view-users` if needed).
   - Open the service account user (`service-account-drive-service-account`), set **Email** to `service-account@example.local`, set **Email verified** to **On**, and save.
3. Ensure **`openid`** is available under **Client scopes** (or requested in scope).

### Attach Token-Exchange & Impersonation Policies

Create a **Client** policy (`allow-drive-service-account-policy`, Positive logic, client `drive-service-account`) and attach it to all three permissions:

1. **Users → Permissions → `user-impersonated`** (enable permissions first).
2. **Clients → `account` → Permissions → `token-exchange`** (enable permissions first).
3. **Clients → `drive` → Permissions → `token-exchange`** (enable permissions first).

### Create Target User in Keycloak

Go to **Users** → **Add user**, create a user (for example `bruce@mcpher.com`) with **Email verified** set to **On** and matching profile fields.

---

## Step 3: Provision Matching Users in Drive's Database

Because `/external_api/` does not auto-provision unknown users from tokens, create matching `User` rows in Drive's PostgreSQL database (`User.save()` runs `full_clean()`, so supply a non-blank password such as `'!'`):

```bash
docker compose exec app-dev python manage.py shell -c "
from core.models import User

for email, full_name, short_name in [
    ('service-account@example.local', 'Drive Service Account', 'Service'),
    ('bruce@mcpher.com', 'Bruce McPherson', 'Bruce'),
]:
    user, created = User.objects.get_or_create(
        sub=email,
        defaults={
            'email': email,
            'full_name': full_name,
            'short_name': short_name,
            'password': '!',
        }
    )
    print(user.sub, 'created:', created)
"
```

---

## Step 4: Configure & Authenticate with the `gas-fakes` CLI

### 1. Initialize Configuration (`gas-fakes init`)

Run `gas-fakes init` and select **`lsn`** (La Suite Numérique) as a backend:

```bash
gas-fakes init -b lsn
```

For multiple backends simultaneously, you can use a comma separated list eg: -b "google,lsn,ksuite"

When prompted for LSN options, provide your values (or defaults):

- `LSN_DRIVE_API_URL` (e.g., `http://localhost:8071`)
- `LSN_KEYCLOAK_TOKEN_URL` (e.g., `http://localhost:8083/realms/drive/protocol/openid-connect/token`)
- `LSN_SERVICE_ACCOUNT_CLIENT_ID` (e.g., `drive-service-account`)
- `LSN_SERVICE_ACCOUNT_CLIENT_SECRET`
- `LSN_SUBJECT` (target user email/UUID to impersonate, e.g., `bruce@mcpher.com`, or blank for service account)
- Optional local RustFS / S3 fallback variables for `/media/` 403 handling on localhost:
  - `LSN_RUSTFS_ENDPOINT` (e.g., `http://localhost:9000`)
  - `AWS_S3_DOMAIN_REPLACE` (e.g., `http://localhost:9000`)
  - `AWS_STORAGE_BUCKET_NAME` (e.g., `drive-media-storage`)
  - `AWS_S3_REGION_NAME` (e.g., `eu-east-1`)
  - `AWS_S3_ACCESS_KEY_ID` / `AWS_S3_SECRET_ACCESS_KEY`
  - `RUSTFS_ACCESS_KEY` / `RUSTFS_SECRET_KEY`

Example `.env` entries for LSN:

```env
LSN_DRIVE_API_URL="http://localhost:8071"
LSN_KEYCLOAK_TOKEN_URL="http://localhost:8083/realms/drive/protocol/openid-connect/token"
LSN_SERVICE_ACCOUNT_CLIENT_ID="drive-service-account"
LSN_SERVICE_ACCOUNT_CLIENT_SECRET="<PASTE_YOUR_CLIENT_SECRET_HERE>"
LSN_SUBJECT="bruce@mcpher.com"

# Local RustFS fallback for /media/ 403 on localhost
LSN_RUSTFS_ENDPOINT="http://localhost:9000"
AWS_S3_DOMAIN_REPLACE="http://localhost:9000"
AWS_STORAGE_BUCKET_NAME="drive-media-storage"
AWS_S3_REGION_NAME="eu-east-1"
AWS_S3_ACCESS_KEY_ID="drive"
AWS_S3_SECRET_ACCESS_KEY="password"
RUSTFS_ACCESS_KEY="drive"
RUSTFS_SECRET_KEY="password"
```

Note that when downloading media, I could not get the nginx component of LFS to pass through authentication to be able to access its backend object store, so as a workaround we access the backend store directly after getting the id information from LSN. This is why we need the backend access information. 

### 2. Verify Authentication (`gas-fakes auth`)

Test your `.env` credentials and token exchange against LSN using:

```bash
gas-fakes auth 
```


A successful run will print the authenticated LSN user details (`me.email` / name) and report any configured RustFS/S3 fallback settings.

---

## Troubleshooting

- **`401: Login failed: No user found for the given access token`:** Create the matching `User` (`sub`) in Drive's PostgreSQL database via the Django shell command in **Step 3**.
- **`403: Client not allowed to exchange`:** Verify `allow-drive-service-account-policy` is attached to all three permissions (`Users → user-impersonated`, `Clients → account → token-exchange`, and `Clients → drive → token-exchange`) and `audience: 'drive'` is used.
- **`EACCES: permission denied` during `make` on macOS:** Append `DOCKER_USER=1000:1000` after the `make` target (`make bootstrap DOCKER_USER=1000:1000`, `make run DOCKER_USER=1000:1000`).
- **`.c__app` modal error in browser on `http://localhost:3000`:** Restrict browser extensions such as Vue Devtools from injecting into `localhost:3000` before React hydration.

## Some lsn oddities

LSN Drive maps quite well to Drive but there are some oddities - for example setting the content of ta file changes its ID - most of these oddities are handled by the lsn emulator . Some info [here](./lsn-oddities.md)

# Gas-Fakes Progress Summary

| Service | Classes | Methods | Completed | In Progress | Not Started |
|---|---|---|---|---|---|
| [Base](../progress/base.md) | 17 | 127 | 61 | 2 | 64 |
| [Cache](../progress/cache.md) | 2 | 11 | 7 | 4 | 0 |
| [Calendar](../progress/calendar.md) | 13 | 273 | 273 | 0 | 0 |
| [Charts](../progress/charts.md) | 29 | 238 | 37 | 0 | 201 |
| [Content](../progress/content.md) | 3 | 16 | 16 | 0 | 0 |
| [Document](../progress/document.md) | 47 | 1032 | 880 | 12 | 140 |
| [Drive](../progress/drive.md) | 8 | 164 | 139 | 0 | 25 |
| [Forms](../progress/forms.md) | 41 | 504 | 266 | 0 | 238 |
| [Gmail](../progress/gmail.md) | 6 | 168 | 167 | 0 | 1 |
| [HTML](../progress/html.md) | 6 | 39 | 34 | 0 | 5 |
| [JDBC](../progress/jdbc.md) | 20 | 753 | 311 | 0 | 442 |
| [Lock](../progress/lock.md) | 2 | 7 | 7 | 0 | 0 |
| [LSN Drive Progress

This service lets scripts create, find, and modify files and folders in Google Drive. Although the built-in Drive service is easier to use, it has some limitations. For the most up-to-date features and support, and to access files or folders in shared drives, use the advanced Drive service.

**Overall Progress:** 145/164 completed (88.4%) · 19 unimplementable · 0 untested · 0 in progress · 0 not started

Scanned source files (`src/support/lsn`): `src/support/lsn/handlelsn.js`, `src/support/lsn/localrust.js`, `src/support/lsn/lsnabout.js`, `src/support/lsn/lsnauth.js`, `src/support/lsn/lsndrive.js`, `src/support/lsn/lsnfiles.js`, `src/support/lsn/lsnhelpers.js`, `src/support/lsn/lsnpermissions.js`, `src/services/driveapp/fakedriveapp.js`, `src/services/driveapp/fakedrivefile.js`, `src/services/driveapp/fakedrivefolder.js`, `src/support/peeker.js`, `src/services/driveapp/fakedrivemeta.js`, `src/services/common/fakeuser.js`

---

## Class: [FolderIterator](../progress/lsn-drive.md) | 8 | 145 | 145 | 0 | 0 |
| [LSN Drive Summary

| Metric | Count |
| --- | ---: |
| Completed | 145 |
| Unimplementable | 19 |
| Untested | 0 |
| In Progress | 0 |
| Not Started | 0 |
| Total | 164 |
| Completion (%) | 88.4% |

## By Class

| Class | Completed | Unimplementable | Untested | In Progress | Not Started | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FolderIterator | 3 | 0 | 0 | 0 | 0 | 3 |
| Folder | 53 | 3 | 0 | 0 | 0 | 56 |
| User | 2 | 2 | 0 | 0 | 0 | 4 |
| FileIterator | 3 | 0 | 0 | 0 | 0 | 3 |
| Access | 2 | 3 | 0 | 0 | 0 | 5 |
| DriveApp | 23 | 2 | 0 | 0 | 0 | 25 |
| Permission | 4 | 3 | 0 | 0 | 0 | 7 |
| File | 55 | 6 | 0 | 0 | 0 | 61 |
](../progress/lsn-drive-summary.md) | 0 | 0 | 0 | 0 | 0 |
| [Mail](../progress/mail.md) | 1 | 5 | 0 | 0 | 5 |
| [Properties](../progress/properties.md) | 4 | 11 | 6 | 5 | 0 |
| [Script](../progress/script.md) | 16 | 84 | 22 | 0 | 62 |
| [Slides](../progress/slides.md) | 76 | 1288 | 1005 | 0 | 283 |
| [Spreadsheet](../progress/spreadsheet.md) | 108 | 1771 | 1301 | 19 | 451 |
| [URL Fetch](../progress/urlfetch.md) | 2 | 13 | 12 | 0 | 1 |
| [Utilities](../progress/utilities.md) | 5 | 59 | 59 | 0 | 0 |
| [XML](../progress/xml.md) | 14 | 149 | 142 | 0 | 7 |
| **Total** | **428** | **6857** | **4890** | **42** | **1925** |

# LSN Drive Summary

| Metric | Count |
| --- | ---: |
| Completed | 145 |
| Unimplementable | 19 |
| Untested | 0 |
| In Progress | 0 |
| Not Started | 0 |
| Total | 164 |
| Completion (%) | 88.4% |

## By Class

| Class | Completed | Unimplementable | Untested | In Progress | Not Started | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FolderIterator | 3 | 0 | 0 | 0 | 0 | 3 |
| Folder | 53 | 3 | 0 | 0 | 0 | 56 |
| User | 2 | 2 | 0 | 0 | 0 | 4 |
| FileIterator | 3 | 0 | 0 | 0 | 0 | 3 |
| Access | 2 | 3 | 0 | 0 | 0 | 5 |
| DriveApp | 23 | 2 | 0 | 0 | 0 | 25 |
| Permission | 4 | 3 | 0 | 0 | 0 | 7 |
| File | 55 | 6 | 0 | 0 | 0 | 61 |


## <img src="../pngs/logo.png" alt="gas-fakes logo" width="50" align="top"> Further Reading



## Watch the gas-fakes intro video

[![Watch the intro video](../pngs/introvideo.png)](https://youtu.be/oEjpIrkYpEM)

## Watch the explainer about delegating work to local LLMs to save token costs

[![Use local LLMs to save tokens](../pngs/hybrid_LLM_Architecture_Overview.png)](https://youtu.be/tcvU2NLEaNE)

## Watch the gf_agent video on natural language automation

[![Use natural language with gf_agent](../pngs/gfagent.png)](https://youtu.be/lujByoX71HU)

## Watch the local webapps and addons development video

[![Local Apps Script Webapp and UI Emulation with gas-fakes](../pngs/srv.jpg)](https://youtu.be/vH9wl7QloZ4)

## Read more docs

- [release notes](../versionnotes/)
- [gas fakes intro video](https://youtu.be/oEjpIrkYpEM)
- [getting started](../GETTING_STARTED.md) - how to handle authentication for Workspace scopes.
- [readme](../README.md)
- [apps script parity](../notes/parity.md)
- [La Suite numérique drive emulation authentication, and CLI setup](../notes/lsn-setup.md)
- [omlx setup](../notes/omlx-setup.md)
- [Natural Language Automation with Gemini Skills & MCP Server](../notes/gemini-skills-mcp.md) - new skills-based agent approach.
- [Add agent skills to gf_agent](https://ramblings.mcpher.com/add-skills-gf_agent/)
- [gf_agent documentation](../../gf_agent/README.md) - instructions for the Gemini CLI automation agent and MCP server.
- [gas fakes cli](../notes/gas-fakes-cli.md)
- [local add-on and webapp development with gas-fakes](../notes/local-web-development.md)
- [Bringing the webapp home](https://ramblings.mcpher.com/local-apps-script-webapp-and-ui-emulation/)
- [Local development example code](https://github.com/brucemcpherson/gf-serve)
- [github actions using adc](https://github.com/brucemcpherson/gas-fakes-actions-adc)
- [github actions using dwd and wif](https://github.com/brucemcpherson/gas-fakes-actions-dwd)
- [ksuite as a back end](../notes/ksuite_poc.md)
- [msgraph as a back end](../notes/msgraph.md)
- [resurrecting scriptDb repo](https://github.com/brucemcpherson/scriptdb-redux)
- [Resurrecting ScriptDb – nosql database for Apps Script](https://ramblings.mcpher.com/resurrecting-scriptdb-nosql-database-for-apps-script/)
- [gas-fakes in serverless containers](https://docs.google.com/presentation/d/1JlXF9T--DD4ERHopyP3WyAMhjRCxxHblgCP5ynxaJ3k/edit?usp=sharing)
- [apps script - a lingua franca for workspace platforms](https://ramblings.mcpher.com/apps-script-a-lingua-franca/)
- [Apps Script: A ‘Lingua Franca’ for the Multi-Cloud Era](https://ramblings.mcpher.com/apps-script-with-ksuite/)
- [running gas-fakes on google cloud run](https://github.com/brucemcpherson/gas-fakes-containers)
- [running gas-fakes on google kubernetes engine](https://github.com/brucemcpherson/gas-fakes-containers)
- [running gas-fakes on Amazon AWS lambda](https://github.com/brucemcpherson/gas-fakes-containers)
- [running gas-fakes on Azure ACA](https://github.com/brucemcpherson/gas-fakes-containers)
- [running gas-fakes on Github actions](https://github.com/brucemcpherson/gas-fakes-containers)
- [jdbc notes](../notes/jdbc-notes.md)
- [Yes – you can run native apps script code on Azure ACA as well!](https://ramblings.mcpher.com/yes-you-can-run-native-apps-script-code-on-azure-aca-as-well/)
- [Yes – you can run native apps script code on AWS Lambda!](https://ramblings.mcpher.com/apps-script-on-aws-lambda/)
- [initial idea and thoughts - how it all started](https://ramblings.mcpher.com/a-proof-of-concept-implementation-of-apps-script-environment-on-node/)
- [Inside the volatile world of a Google Document](https://ramblings.mcpher.com/inside-the-volatile-world-of-a-google-document/)
- [Apps Script Services on Node – using apps script libraries](https://ramblings.mcpher.com/apps-script-services-on-node-using-apps-script-libraries/)
- [Apps Script environment on Node – more services](https://ramblings.mcpher.com/apps-script-environment-on-node-more-services/)
- [Turning async into synch on Node using workers](https://ramblings.mcpher.com/turning-async-into-synch-on-node-using-workers/)
- [All about Apps Script Enums and how to fake them](https://ramblings.mcpher.com/all-about-apps-script-enums-and-how-to-fake-them/)
- [colaborators](../collaborators.md) - additional information for collaborators
- [oddities](../notes/oddities.md) - a collection of oddities uncovered during this project
- [named colors](../notes/named-colors.md)
- [sandbox](../notes/sandbox.md)
- [senstive scopes](../notes/workspace_scopes.md)
- [using apps script libraries with gas-fakes](../notes/libraries.md)
- [how libhandler works](../libhandler.md)
- [article:using apps script libraries with gas-fakes](https://ramblings.mcpher.com/how-to-use-apps-script-libraries-directly-from-node/)
- [named range identity](../notes/named-range-identity.md)
- [Workspace scopes with local authentication](../notes/workspace_scopes.md)
- [sharing cache and properties between gas-fakes and live apps script](https://ramblings.mcpher.com/sharing-cache-and-properties-between-gas-fakes-and-live-apps-script/)
- [gas-fakes-cli now has built in mcp server and gemini extension](https://ramblings.mcpher.com/gas-fakes-cli-now-has-built-in-mcp-server-and-gemini-extension/)
- [gas-fakes CLI: Run apps script code directly from your terminal](https://ramblings.mcpher.com/gas-fakes-cli-run-apps-script-code-directly-from-your-terminal/)
- [How to allow access to Workspace scopes with Application Default Credentials](https://ramblings.mcpher.com/how-to-allow-access-to-sensitive-scopes-with-application-default-credentials/)
- [Supercharge Your Google Apps Script Caching with GasFlexCache](https://ramblings.mcpher.com/supercharge-your-google-apps-script-caching-with-gasflexcache/)
- [Fake-Sandbox for Google Apps Script: Granular controls.](https://ramblings.mcpher.com/fake-sandbox-for-google-apps-script-granular-controls/)
- [A Fake-Sandbox for Google Apps Script: Securely Executing Code Generated by Gemini CLI](https://ramblings.mcpher.com/gas-fakes-sandbox/)
- [Power of Google Apps Script: Building MCP Server Tools for Gemini CLI and Google Antigravity in Google Workspace Automation](https://medium.com/google-cloud/power-of-google-apps-script-building-mcp-server-tools-for-gemini-cli-and-google-antigravity-in-71e754e4b740)
- [A New Era for Google Apps Script: Unlocking the Future of Google Workspace Automation with Natural Language](https://medium.com/google-cloud/a-new-era-for-google-apps-script-unlocking-the-future-of-google-workspace-automation-with-natural-a9cecf87b4c6)
- [Next-Generation Google Apps Script Development: Leveraging Antigravity and Gemini 3.0](https://medium.com/google-cloud/next-generation-google-apps-script-development-leveraging-antigravity-and-gemini-3-0-c4d5affbc1a8)
- [Modern Google Apps Script Workflow Building on the Cloud](https://medium.com/google-cloud/modern-google-apps-script-workflow-building-on-the-cloud-2255dbd32ac3)
- [Bridging the Gap: Seamless Integration for Local Google Apps Script Development](https://medium.com/@tanaike/bridging-the-gap-seamless-integration-for-local-google-apps-script-development-9b9b973aeb02)
- [Next-Level Google Apps Script Development](https://medium.com/google-cloud/next-level-google-apps-script-development-654be5153912)
- [Secure and Streamlined Google Apps Script Development with gas-fakes CLI and Gemini CLI Extension](https://medium.com/google-cloud/secure-and-streamlined-google-apps-script-development-with-gas-fakes-cli-and-gemini-cli-extension-67bbce80e2c8)
- [Secure and Conversational Google Workspace Automation: Integrating Gemini CLI with a gas-fakes MCP Server](https://medium.com/google-cloud/secure-and-conversational-google-workspace-automation-integrating-gemini-cli-with-a-gas-fakes-mcp-0a5341559865)
- [A Fake-Sandbox for Google Apps Script: A Feasibility Study on Securely Executing Code Generated by Gemini CL](https://medium.com/google-cloud/a-fake-sandbox-for-google-apps-script-a-feasibility-study-on-securely-executing-code-generated-by-cc985ce5dae3)
- [gas-fakes v2.6 brings Google Apps Script to La Suite Numérique](https://ramblings.mcpher.com/gas-fakes-lsn-intro/)

