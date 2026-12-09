import { useOnlineStatus } from './useOnlineStatus';

export function StatusBadge() {
  const isOnline = useOnlineStatus();

  return <p>{isOnline ? 'Online' : 'Offline'}</p>;
}
