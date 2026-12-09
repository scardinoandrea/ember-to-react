interface Props {
  messages: string[];
  loading: boolean;
  unreadOnly: boolean;
}

export function Inbox({ messages, loading, unreadOnly }: Props) {
  const hasMessages = messages.length > 0;

  let status = <p>Nothing here</p>;
  if (loading) status = <p>Loading...</p>;
  else if (hasMessages) status = <p>{messages.length} messages</p>;

  return (
    <>
      {status}
      {!loading && <button type="button">Refresh</button>}
      <span>{unreadOnly ? 'Unread only' : 'All mail'}</span>
    </>
  );
}
