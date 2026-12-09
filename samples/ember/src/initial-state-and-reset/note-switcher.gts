import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { array, fn } from '@ember/helper';
import { on } from '@ember/modifier';
import DraftEditor from './draft-editor.gts';

const NOTES: Record<string, string> = { a: 'Buy milk', b: 'Call Sam' };

export default class NoteSwitcher extends Component {
  @tracked noteId = 'a';

  get text(): string {
    return NOTES[this.noteId] ?? '';
  }

  select = (id: string): void => {
    this.noteId = id;
  };

  <template>
    <button type="button" {{on "click" (fn this.select "a")}}>Note A</button>
    <button type="button" {{on "click" (fn this.select "b")}}>Note B</button>
    {{#each (array this.noteId) key="@identity" as |id|}}
      <DraftEditor @initialText={{this.text}} />
    {{/each}}
  </template>
}
