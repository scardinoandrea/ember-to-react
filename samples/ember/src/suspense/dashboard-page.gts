import type { TOC } from '@ember/component/template-only';
import type { Dashboard } from './dashboard-route.ts';

const DashboardPage: TOC<{ Args: { model: Dashboard } }> = <template>
  <p>{{@model.stats}}</p>
  <p>{{@model.activity}}</p>
</template>;

export default DashboardPage;
