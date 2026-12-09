import Component from '@glimmer/component';
import Tabs from './tabs.gts';

export default class PricingTabs extends Component {
  <template>
    <Tabs @initial="monthly" as |tabs|>
      <tabs.Tab @id="monthly">Monthly</tabs.Tab>
      <tabs.Tab @id="yearly">Yearly</tabs.Tab>
    </Tabs>
  </template>
}
