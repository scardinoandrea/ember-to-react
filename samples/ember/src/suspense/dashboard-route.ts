import Route from '@ember/routing/route';

export interface Dashboard {
  stats: string;
  activity: string;
}

const fetchText = async (url: string): Promise<string> => (await fetch(url)).text();

// Both requests run in parallel, but the route waits for the slower one.
export default class DashboardRoute extends Route {
  override async model(): Promise<Dashboard> {
    const [stats, activity] = await Promise.all([
      fetchText('/api/stats'),
      fetchText('/api/activity'),
    ]);
    return { stats, activity };
  }
}
