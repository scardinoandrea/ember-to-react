export interface Post {
  id: string;
  title: string;
}

// #region show
export interface User {
  id: string;
  name: string;
  createdAt: Date;
}

interface UserPayload {
  id: string;
  name: string;
  created_at: string;
}

export async function fetchUser(id: string, signal: AbortSignal): Promise<User> {
  const response = await fetch(`/api/users/${encodeURIComponent(id)}`, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const payload = (await response.json()) as UserPayload;
  return { id: payload.id, name: payload.name, createdAt: new Date(payload.created_at) };
}
// #endregion
