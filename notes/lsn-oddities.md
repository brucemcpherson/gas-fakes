# LSN Drive & Local RustFS Integration Notes

This document summarizes how `gas-fakes` interacts with **La Suite Numérique (LSN) Drive** and local **RustFS** object storage, including the behaviors and workarounds required in local/test environments.

## 1. Content Updates (`setContent` / `update`) and Item ID Replacement

- **How LSN handles byte updates:** When updating file bytes (`setContent` -> `Drive.Files.update` -> `uploadFile(..., fileId)`), LSN's external upload flow (`POST .../children/` -> `PUT` policy -> `POST .../upload-ended/`) creates a **new item record with a new ID** rather than mutating the existing item in place.
- **Restoring items can also change IDs:** Restoring an item via `POST /external_api/v1.0/items/{id}/restore/` can likewise yield a new/restored item ID. `restoreFile` inspects the restore response (`id`, `item?.id`, `restored_item?.id`) before fetching metadata, and `LsnFiles.update` returns the restored item record rather than querying the superseded ID.
- **Parent resolution fallback:** When `existing.parents` is empty on an LSN item, `uploadFile` checks `__platformCustom.parent?.id`, `__platformCustom.parent_id`, or the parent segment of a dot-separated `__platformCustom.path` (`"<ancestor>.<parentId>.<itemId>"`) before falling back to `getMainWorkspaceId()`, ensuring replacement items stay in their folder.
- **Old item cleanup:** Once a replacement item with a new ID is created, `uploadFile` deletes the superseded `fileId` so folder listings (`getFiles()` / `Drive.Files.list()`) do not keep stale items.
- **Sandbox & cache synchronization:** In `FakeAdvDriveFiles.update` and `Syncit.fxStreamUpMedia`, when `ScriptApp.__platform === "lsn"` and `updated.id !== fileId`, the new ID is registered in sandbox mode (`__addAllowed` / `addFile`) and stale cache state for `fileId` is cleared.

## 2. Hierarchy, Search, Pagination, and Metadata Mapping

- **Path/depth hierarchy instead of `parents`:** LSN item schemas encode hierarchy via dot-delimited `path` and `depth` rather than a `parents` property; `translateFile` derives `parents` from explicit parent context, `parent`/`parent_id`, or the second-to-last segment of `path`.
- **Pagination tokens as URLs:** LSN returns full pagination URLs (or URL-encoded URLs) in `next` rather than bare page numbers. `listFiles` decodes/extracts the `page` parameter from incoming `pageToken` values and normalizes `nextPageToken` so requests do not fail with `Invalid page.` 404 errors.
- **Query subset & descendant traversal:** `LsnFiles.list` parses `'parentId' in parents`, `mimeType =` / `!=`, `name`/`title =` or `contains`, and `trashed = true/false`. When searching by name or MIME type without a fixed parent, it combines `/external_api/v1.0/items/search/` with paginated descendant traversal (`_collectDescendants`) because search indexing can lag behind newly created items.
- **Favorites, descriptions, and omitted fields:** `translateFile` maps `is_favorite` to `starred` (`POST` / `DELETE /external_api/v1.0/items/{id}/favorite/`) and `description` (`PATCH /external_api/v1.0/items/{id}/`), while LSN omits a `shareable_by_editors` flag and appends numeric suffixes (such as `_01`) when duplicate names occur in the same scope.

## 3. MIME Types, Extensions, and UI Viewing Behavior

- **MIME type preservation:** `gas-fakes` passes the caller/blob MIME type through (`mimeType` / `resolvedMime`) without overriding it to satisfy UI labels.
- **Extension validation:** LSN's backend enforces allowed filename extensions on item creation (`POST .../children/`), returning `400 Bad Request` (`item_create_file_extension_not_allowed`) for disallowed or extensionless filenames depending on backend configuration.
- **Built-in viewer vs. external editors:** In LSN Drive, PDFs have built-in viewing (`Format: PDF`), while office formats (such as `.odt` templates or spreadsheets/presentations) rely on external WOPI/editor configuration and may show `"Unsupported format"` or `Format: Other` when unmapped or extensionless in local setups.

## 4. Local `/media/` Proxy Auth and RustFS Fallback

- **Why `/media/` can return `403`:** Downloading via `/media/item/<id>/<filename>` or `/api/v1.0/items/<id>/download/` can return a `/media/` URL where media authentication expects session authentication rather than a Bearer token, resulting in `403`.
- **Local RustFS fallback:** In `LsnFiles.downloadFile`, when a non-presigned `/media/` request on a local host (`localhost`, `127.0.0.1`, `::1`) fails with `403`, `gas-fakes` falls back to `downloadFromLocalRustFs(meta, resolvedTarget)` to retrieve the file bytes locally. Presigned URLs (`X-Amz-Signature`, `X-Amz-Algorithm`, `Signature`, `AWSAccessKeyId`) are fetched directly without Bearer headers.