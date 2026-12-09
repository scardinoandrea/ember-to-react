import Component from '@glimmer/component';
import { concat, uniqueId } from '@ember/helper';

interface Signature {
  Args: { label: string; hint: string };
}

export default class LabeledField extends Component<Signature> {
  <template>
    {{#let (uniqueId) as |id|}}
      <label for={{id}}>{{@label}}</label>
      <input id={{id}} aria-describedby={{concat id "-hint"}} />
      <p id={{concat id "-hint"}}>{{@hint}}</p>
    {{/let}}
  </template>
}
