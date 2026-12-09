type Task = { id: string; label: string; done: boolean };

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) return <p>Nothing to do.</p>;
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} className={task.done ? 'done' : undefined}>
          {task.label}
        </li>
      ))}
    </ul>
  );
}
