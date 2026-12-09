import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';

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

  <template>
    <ul>
      {{#each this.tasks key="id" as |task|}}
        <li>
          {{task.title}}
          <button type="button" {{on "click" (fn this.remove task.id)}}>Remove</button>
        </li>
      {{else}}
        <li>All done</li>
      {{/each}}
    </ul>
  </template>
}
