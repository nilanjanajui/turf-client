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

export const SPORTS = ["football", "cricket", "badminton", "tennis", "basketball"];

// Where each role lands after login.
export const dashboardPath = (role) => `/dashboard/${role}`;

// Only allow redirects inside our own site ("/x"), never "//evil.com".
export const safeRedirect = (path) => (path?.startsWith("/") && !path.startsWith("//") ? path : null);

// 18 -> "6pm", 0 or 24 -> "12am"
export const formatHour = (h) => `${h % 12 || 12}${h < 12 || h === 24 ? "am" : "pm"}`;
export const formatSlot = (slot) => `${formatHour(slot)} - ${formatHour(slot + 1)}`;

export const taka = (n) => `৳${Number(n).toLocaleString("en-IN")}`;
