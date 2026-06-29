// Lightweight fetch wrapper for the VetCare backend API.
// Replaces the base44 SDK. In dev, Vite proxies `/api` to the backend;
// in production the API and frontend are served from the same origin.
const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request(path, { method = "GET", body, headers } = {}) {
  const opts = { method, headers: { ...headers } };

  if (body !== undefined) {
    if (body instanceof FormData) {
      opts.body = body; // let the browser set the multipart boundary
    } else {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
  }

  const res = await fetch(`${API_BASE}${path}`, opts);

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      /* ignore non-JSON error bodies */
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return null;
  return res.json();
}

function toQueryString(params = {}) {
  const usable = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== "",
  );
  if (usable.length === 0) return "";
  const search = new URLSearchParams();
  for (const [k, v] of usable) search.append(k, v);
  return `?${search.toString()}`;
}

export { request, toQueryString, API_BASE };
