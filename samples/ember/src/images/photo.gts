import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { src: string; alt: string; width: number; height: number };
}

export default class Photo extends Component<Signature> {
  @tracked loaded = false;

  onLoad = (): void => {
    this.loaded = true;
  };

  <template>
    {{! The "pending" class hides the image but keeps its box, so nothing moves. }}
    <img
      src={{@src}}
      alt={{@alt}}
      width={{@width}}
      height={{@height}}
      class={{unless this.loaded "pending"}}
      {{on "load" this.onLoad}}
    />
  </template>
}
