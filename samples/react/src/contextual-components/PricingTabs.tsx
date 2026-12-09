import { Tabs } from './Tabs';

export function PricingTabs() {
  return (
    <Tabs initial="monthly">
      <Tabs.Tab id="monthly">Monthly</Tabs.Tab>
      <Tabs.Tab id="yearly">Yearly</Tabs.Tab>
    </Tabs>
  );
}
