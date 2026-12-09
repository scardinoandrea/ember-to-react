import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Task {
  id: string;
  title: string;
}

export default class RemovableList extends Component {
  @tracked tasks: Task[] = [
    { id: 'a', title: 'Write docs' },
    { id: 'b', title: 'Review pull request' },
  ];

  remove = (id: string): void => {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  };
}
