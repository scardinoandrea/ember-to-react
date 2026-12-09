import { useState } from 'react';

interface LikeButtonProps {
  onChange?: (liked: boolean) => void;
}

export function LikeButton({ onChange }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);

  const toggle = () => {
    setLiked(!liked);
    onChange?.(!liked);
  };

  return (
    <button type="button" aria-pressed={liked} onClick={toggle}>
      {liked ? 'Liked' : 'Like'}
    </button>
  );
}
