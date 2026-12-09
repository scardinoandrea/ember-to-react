import Component from '@glimmer/component';

interface Task {
  id: string;
  title: string;
}

interface Signature {
  Args: { tasks: Task[] };
}

export default class TaskList extends Component<Signature> {}
