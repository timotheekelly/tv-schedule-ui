const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export async function fetchSchedule() {
  const response = await fetch(`${API_BASE_URL}/api/schedules`, { credentials: "include" });

  if (response.status === 204) return null;

  if (!response.ok) {
    throw new Error(`Failed to fetch schedule: ${response.status}`);
  }

  return response.json();
}

export async function createSchedule(prompt) {
  const response = await fetch(
    `${API_BASE_URL}/api/schedules/create/${encodeURIComponent(prompt)}`,
    { method: "POST", credentials: "include" }
  );

  if (!response.ok) {
    throw new Error(`Failed to create schedule: ${response.status}`);
  }

  if (response.status === 204) return null;

  return response.json();
}

// There's no backend support for this yet - this call will 404 until a
// PUT /api/schedules endpoint exists to persist an edited week.
export async function saveSchedule(weekPlan) {
  const response = await fetch(`${API_BASE_URL}/api/schedules`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(weekPlan)
  });

  if (!response.ok) {
    throw new Error(`Failed to save schedule: ${response.status}`);
  }

  if (response.status === 204) return null;

  return response.json();
}