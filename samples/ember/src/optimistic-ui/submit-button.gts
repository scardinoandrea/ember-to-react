import Component from '@glimmer/component';

interface Signature {
  Args: { label: string; running: boolean };
}

export default class SubmitButton extends Component<Signature> {
  <template>
    <button type="submit" disabled={{@running}}>{{if @running "Saving..." @label}}</button>
  </template>
}
