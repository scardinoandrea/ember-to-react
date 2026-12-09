import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

// #region show
export default class Clicker extends Component<{ Blocks: { default: [] } }> {
  @tracked count = 0;

  increment = (): void => {
    this.count++;
  };

  <template>
    <button type="button" {{on "click" this.increment}}>Clicked {{this.count}}</button>
    {{yield}}
  </template>
}

const Report = <template><p>Quarterly report</p></template>;

export const Page = <template>
  <Clicker><Report /></Clicker>
</template>;
// #endregion
