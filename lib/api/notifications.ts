const BASE = "http://localhost:8080";

// NOTE: the backend exposes no /notifications endpoint. This request is
// intentionally dangling — it asserts the linker leaves unmatched requests
// unlinked rather than inventing an edge.
export async function fetchNotifications(): Promise<unknown[]> {
  const res = await fetch(`${BASE}/notifications`);
  return res.json();
}
