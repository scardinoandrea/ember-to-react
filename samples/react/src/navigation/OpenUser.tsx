import { useNavigate } from '@tanstack/react-router';

interface Props {
  userId: string;
}

// #region show
export function OpenUser({ userId }: Props) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => void navigate({ to: '/users/$userId', params: { userId } })}
    >
      Open
    </button>
  );
}
// #endregion
