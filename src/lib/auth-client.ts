export const AUTH_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  LOGOUT: "/api/auth/logout",
  ME: "/api/auth/me",
};

/**
 * Client-side helper to handle logout
 */
export async function logout() {
  await fetch(AUTH_ENDPOINTS.LOGOUT, { method: "POST" });
  window.location.href = "/sign-in";
}
