import { useState } from 'react';

export function MuteToggle({ onChange }: { onChange: (muted: boolean) => void }) {
  const [muted, setMuted] = useState(false);

  function toggle() {
    const next = !muted;
    setMuted(next);
    onChange(next);
  }

  return (
    <button type="button" aria-pressed={muted} onClick={toggle}>
      {muted ? 'Unmute' : 'Mute'}
    </button>
  );
}
