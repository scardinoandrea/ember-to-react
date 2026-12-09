import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { dropTask } from 'ember-concurrency';
import { saveSubscriber } from '../api.ts';

export default class SubscribeForm extends Component {
  @tracked message = '';

  subscribe = dropTask(async (form: HTMLFormElement) => {
    const email = String(new FormData(form).get('email') ?? '');
    form.reset();
    if (!email.includes('@')) {
      this.message = 'Enter a valid email';
      return;
    }
    await saveSubscriber(email);
    this.message = `Subscribed ${email}`;
  });

  submit = (event: SubmitEvent): void => {
    event.preventDefault();
    void this.subscribe.perform(event.target as HTMLFormElement);
  };
}
