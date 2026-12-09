import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';

export default class WidthLabel extends Component {
  @tracked width = 0;

  observeWidth = modifier((element) => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry) this.width = Math.round(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  });

  <template>
    <div {{this.observeWidth}}>{{this.width}}px wide</div>
  </template>
}
