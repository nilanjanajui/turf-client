// One small helper for every call to our server.
// The login cookie is sent automatically because /api is on the same domain.
export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong");
    error.status = res.status;
    error.errors = data.errors; // field errors from server validation
    throw error;
  }
  return data;
}

// Where each role lands after login.
export const dashboardPath = (role) => `/dashboard/${role}`;

// Only allow redirects inside our own site ("/x"), never "//evil.com".
export const safeRedirect = (path) => (path?.startsWith("/") && !path.startsWith("//") ? path : null);

export const formatSlot = (slot) => {
  const fmt = (h) => `${h % 12 || 12}${h < 12 || h === 24 ? "am" : "pm"}`;
  return `${fmt(slot)} - ${fmt(slot + 1)}`;
};

export const taka = (n) => `৳${Number(n).toLocaleString("en-IN")}`;
