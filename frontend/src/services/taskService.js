const API_URL = import.meta.env.DEV
  ? "http://localhost:5000/api/tasks"
  : "/api/tasks";

async function request(path = "", options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      }
    });
  } catch {
    throw new Error("Could not connect to the server. Please try again.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export function getTasks({ search = "", status = "", page = 1, limit = 20 } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  return request(`?${params.toString()}`);
}

export function createTask(task) {
  return request("", { method: "POST", body: JSON.stringify(task) });
}

export function updateTask(id, task) {
  return request(`/${id}`, { method: "PUT", body: JSON.stringify(task) });
}

export function toggleTask(id) {
  return request(`/${id}/toggle`, { method: "PATCH" });
}

export function deleteTask(id) {
  return request(`/${id}`, { method: "DELETE" });
}
