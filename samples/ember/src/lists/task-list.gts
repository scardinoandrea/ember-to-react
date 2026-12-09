import Component from '@glimmer/component';

interface Task {
  id: string;
  title: string;
}

interface Signature {
  Args: { tasks: Task[] };
}

export default class TaskList extends Component<Signature> {
  <template>
    <ul>
      {{#each @tasks key="id" as |task|}}
        <li>{{task.title}}</li>
      {{else}}
        <li>No tasks</li>
      {{/each}}
    </ul>
  </template>
}
