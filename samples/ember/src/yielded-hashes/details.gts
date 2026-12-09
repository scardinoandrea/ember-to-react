import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import Disclosure from './disclosure.gts';

export default class Details extends Component {
  <template>
    <Disclosure as |d|>
      <button type="button" {{on "click" d.toggle}}>Details</button>
      {{#if d.isOpen}}<p>Shipping takes two days.</p>{{/if}}
    </Disclosure>
  </template>
}
