import { useState } from 'react';

interface Task {
  id: string;
  title: string;
}

export function RemovableList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 'a', title: 'Write docs' },
    { id: 'b', title: 'Review pull request' },
  ]);

  const remove = (id: string) => setTasks((current) => current.filter((task) => task.id !== id));

  return (
    <ul>
      {tasks.length === 0 && <li>All done</li>}
      {tasks.map((task) => (
        <li key={task.id}>
          {task.title}
          <button type="button" onClick={() => remove(task.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
