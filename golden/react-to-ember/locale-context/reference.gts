import Component from '@glimmer/component';
import Service, { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export class LocaleService extends Service {
  @tracked lang = 'en';
}

export default class LanguagePicker extends Component {
  @service('locale') declare locale: LocaleService;

  change = (event: Event): void => {
    this.locale.lang = (event.target as HTMLSelectElement).value;
  };

  <template>
    <select aria-label="Language" {{on "change" this.change}}>
      <option value="en" selected={{if (this.isLang "en") true}}>English</option>
      <option value="it" selected={{if (this.isLang "it") true}}>Italiano</option>
    </select>
  </template>

  isLang = (lang: string): boolean => this.locale.lang === lang;
}
