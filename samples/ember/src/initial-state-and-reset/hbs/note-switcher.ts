import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

const NOTES: Record<string, string> = { a: 'Buy milk', b: 'Call Sam' };

export default class NoteSwitcher extends Component {
  @tracked noteId = 'a';

  get text(): string {
    return NOTES[this.noteId] ?? '';
  }

  select = (id: string): void => {
    this.noteId = id;
  };
}
