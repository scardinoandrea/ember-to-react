import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { dropTask } from 'ember-concurrency';
import { saveNote, type Note } from '../api.ts';

export default class Notes extends Component {
  @tracked notes: Note[] = [];

  add = dropTask(async (form: HTMLFormElement) => {
    const text = String(new FormData(form).get('text') ?? '');
    form.reset();
    const draft: Note = { id: crypto.randomUUID(), text, pending: true };
    this.notes = [...this.notes, draft];
    try {
      const saved = await saveNote(text);
      this.notes = this.notes.map((note) => (note.id === draft.id ? saved : note));
    } catch (error) {
      this.notes = this.notes.filter((note) => note.id !== draft.id);
      throw error;
    }
  });

  submit = (event: SubmitEvent): void => {
    event.preventDefault();
    void this.add.perform(event.target as HTMLFormElement);
  };
}
