import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';

const Results: TOC<{ Args: { items: string[] } }> = <template>
  <ul>
    {{#each @items as |item|}}<li>{{item}}</li>{{/each}}
  </ul>
</template>;

export default class Notes extends Component {
  @tracked draft = '';
  items = ['alpha', 'beta', 'gamma'];

  update = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };

  <template>
    <input aria-label="Draft" value={{this.draft}} {{on "input" this.update}} />
    <p>Draft: {{this.draft}}</p>
    <Results @items={{this.items}} />
  </template>
}
