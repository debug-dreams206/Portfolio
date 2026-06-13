import { API_BASE_URL } from "./config";

/**
 * Fetch all projects from the backend.
 * Returns an array of project objects, or throws on failure.
 */
export async function getProjects() {
  const res = await fetch(`${API_BASE_URL}/projects`);
  if (!res.ok) {
    throw new Error(`Failed to load projects (status ${res.status})`);
  }
  return res.json();
}

/**
 * Submit the contact form.
 * @param {{ name: string, email: string, message: string }} data
 */
export async function sendContactMessage(data) {
  const res = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.error || `Failed to send message (status ${res.status})`);
  }

  return body;
}
