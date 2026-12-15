const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

async function parseResponse(response) {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Program request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function buildLibraryUrl(resource, title) {
  const params = new URLSearchParams();

  if (title && title.trim() !== "") {
    params.set("title", title.trim());
  }

  const queryString = params.toString();

  return queryString
    ? `${API_BASE_URL}/api/library/${resource}?${queryString}`
    : `${API_BASE_URL}/api/library/${resource}`;
}

export async function fetchMovieLibrary(title) {
  const response = await fetch(buildLibraryUrl("movies", title), { credentials: "include" });
  return parseResponse(response);
}

export async function fetchTvShowLibrary(title) {
  const response = await fetch(buildLibraryUrl("shows", title), { credentials: "include" });
  return parseResponse(response);
}
