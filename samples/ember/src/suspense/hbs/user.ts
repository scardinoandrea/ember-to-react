import Route from '@ember/routing/route';

export interface User {
  name: string;
}

// The router waits for this promise before it renders the route's template.
export default class UserRoute extends Route {
  override async model({ id }: { id: string }): Promise<User> {
    const response = await fetch(`/api/users/${id}`);
    return (await response.json()) as User;
  }
}
