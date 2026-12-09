import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Signature {
  Args: { src: string; alt: string; width: number; height: number };
}

export default class Photo extends Component<Signature> {
  @tracked loaded = false;

  onLoad = (): void => {
    this.loaded = true;
  };
}
