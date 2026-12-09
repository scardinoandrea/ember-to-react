import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class DraftBox extends Component<{ Args: { items: string[] } }> {
  @tracked draft = '';

  updateDraft = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };
}
