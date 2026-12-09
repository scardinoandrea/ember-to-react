interface Task {
  id: string;
  title: string;
}

interface Props {
  tasks: Task[];
}

export function TaskList({ tasks }: Props) {
  return (
    <ul>
      {tasks.length === 0 && <li>No tasks</li>}
      {tasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}
