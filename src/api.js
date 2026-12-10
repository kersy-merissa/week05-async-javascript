// Part 3, exercise 4: reusable helper that checks response.ok.
// fetch() does NOT reject on 404 or 500, so we throw our own error.
export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
}