import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { dropTask } from 'ember-concurrency';

export default class SaveButton extends Component {
  @dropTask
  *save() {
    yield fetch('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(this.args.settings),
    });
  }

  <template>
    <button type="button" disabled={{this.save.isRunning}} {{on "click" this.save.perform}}>
      {{if this.save.isRunning "Saving..." "Save"}}
    </button>
  </template>
}
