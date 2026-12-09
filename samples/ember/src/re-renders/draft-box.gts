import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import type { TOC } from '@ember/component/template-only';

// #region show
const Results: TOC<{ Args: { items: string[] } }> = <template>
  <ul>
    {{#each @items as |item|}}<li>{{item}}</li>{{/each}}
  </ul>
</template>;

export default class DraftBox extends Component<{ Args: { items: string[] } }> {
  @tracked draft = '';

  updateDraft = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };

  <template>
    <input aria-label="Draft" value={{this.draft}} {{on "input" this.updateDraft}} />
    <Results @items={{@items}} />
  </template>
}
// #endregion
