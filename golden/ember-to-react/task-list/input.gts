import type { TOC } from '@ember/component/template-only';

interface Task {
  id: string;
  label: string;
  done: boolean;
}

interface Signature {
  Args: { tasks: Task[] };
}

const TaskList: TOC<Signature> = <template>
  {{#if @tasks.length}}
    <ul>
      {{#each @tasks key="id" as |task|}}
        <li class={{if task.done "done"}}>{{task.label}}</li>
      {{/each}}
    </ul>
  {{else}}
    <p>Nothing to do.</p>
  {{/if}}
</template>;

export default TaskList;
