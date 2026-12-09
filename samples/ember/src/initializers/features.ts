import type Application from '@ember/application';

export function initialize(application: Application): void {
  application.register('config:features', { betaSearch: true }, { instantiate: false });
  document.documentElement.lang = 'en';
}

export default { initialize };
