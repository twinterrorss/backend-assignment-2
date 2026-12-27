const API_URL = "/api/matches";

async function request(url, options) {
  const response = await fetch(url, options);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${response.status}: ${data.message}`);
  }

  return data;
}

function sendJson(url, method, data) {
  return request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

export function getMatches(filters) {
  const params = new URLSearchParams(filters);
  return request(`${API_URL}?${params}`);
}

export function getMatch(id) {
  return request(`${API_URL}/${id}`);
}

export function createMatch(data) {
  return sendJson(API_URL, "POST", data);
}

export function updateMatch(id, data) {
  return sendJson(`${API_URL}/${id}`, "PUT", data);
}

export function deleteMatch(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}
