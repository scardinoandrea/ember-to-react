import { queryOptions, useQuery } from '@tanstack/react-query';
import type { Post } from './user';

async function fetchPosts(userId: string, signal: AbortSignal): Promise<Post[]> {
  const response = await fetch(`/api/users/${encodeURIComponent(userId)}/posts`, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return (await response.json()) as Post[];
}

// #region show
const postsQuery = (userId: string) =>
  queryOptions({
    queryKey: ['users', userId, 'posts'],
    queryFn: ({ signal }) => fetchPosts(userId, signal),
  });

export function UserPosts({ userId }: { userId: string }) {
  const { data: posts = [] } = useQuery(postsQuery(userId));

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
// #endregion
