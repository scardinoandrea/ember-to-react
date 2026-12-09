import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { onChange: (muted: boolean) => void };
}

export default class MuteToggle extends Component<Signature> {
  @tracked muted = false;

  toggle = (): void => {
    this.muted = !this.muted;
    this.args.onChange(this.muted);
  };

  <template>
    <button type="button" aria-pressed={{if this.muted "true" "false"}} {{on "click" this.toggle}}>
      {{if this.muted "Unmute" "Mute"}}
    </button>
  </template>
}
