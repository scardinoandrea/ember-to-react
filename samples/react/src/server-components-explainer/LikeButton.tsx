// #region show
'use client';

import { useState } from 'react';

// 'use client' marks the boundary: this file needs state and an event handler,
// so it must run in the browser.
export function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button type="button" onClick={() => setLikes((n) => n + 1)}>
      Likes: {likes}
    </button>
  );
}
// #endregion
