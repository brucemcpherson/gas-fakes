// Handle auth and configuration for Grist

const getNetworkErrorCode = (err) => {
  if (!err || typeof err !== "object") return null;
  if (err.cause?.code) return err.cause.code;
  if (Array.isArray(err.cause?.errors)) {
    const firstWithCode = err.cause.errors.find((e) => e && e.code);
    if (firstWithCode) return firstWithCode.code;
  }
  return err.code || null;
};

const formatGristFetchError = (contextLabel, url, err) => {
  const code = getNetworkErrorCode(err);
  if (code === "ECONNREFUSED") {
    return (
      `${contextLabel}: connection refused to ${url} (ECONNREFUSED). ` +
      `Nothing is listening on that host/port—check that the Grist container is running and reachable on the expected host/network.`
    );
  }
  const causeDetail = err?.cause?.message ? ` (cause: ${err.cause.message})` : "";
  return `${contextLabel} to ${url} failed: ${err.message}${causeDetail}`;
};

export const getGristBaseUrl = () => {
  return (process.env.GRIST_BASE_URL || "http://grist:8484").replace(/\/$/, "");
};

export const getGristApiKey = () => {
  return getGristEnv().apiKey;
};

export const getGristAuthHeaders = () => {
  const apiKey = getGristApiKey();
  return {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/json",
  };
};

export const fetchGristWithDiagnostics = async (
  contextLabel,
  url,
  options = {},
) => {
  try {
    return await fetch(url, {
      ...options,
      headers: {
        ...getGristAuthHeaders(),
        ...(options.headers || {}),
      },
    });
  } catch (err) {
    const message = formatGristFetchError(contextLabel, url, err);
    throw new Error(message, { cause: err });
  }
};

export const getGristEnv = () => {
  const keys = {
    apiKey: "GRIST_API_KEY",
  };

  const pack = Object.keys(keys).reduce((p, key) => {
    p[key] = process.env[keys[key]];
    return p;
  }, {});

  const missingKeys = Object.keys(pack).reduce((p, key) => {
    if (!pack[key]) p.push(key);
    return p;
  }, []);

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing Grist environment variables: ${missingKeys.map((k) => keys[k]).join(", ")}`,
    );
  }

  return {
    ...pack,
    baseUrl: getGristBaseUrl(),
    workspaceId: process.env.GRIST_WORKSPACE_ID || null,
  };
};