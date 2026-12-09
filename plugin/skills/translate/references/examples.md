# Worked examples

Two complete replies, one per direction. Match this shape and length. Links come only from `docs-index.md`.

## Example 1: Ember -> React

Pasted snippet:

```gts
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export default class Counter extends Component {
  @tracked count = 0;

  get double() {
    return this.count * 2;
  }

  increment = () => {
    this.count++;
  };

  <template>
    <p>{{this.count}} (double: {{this.double}})</p>
    <button type="button" {{on "click" this.increment}}>+1</button>
  </template>
}
```

Reply:

````md
Reminder: don't paste secrets or proprietary code.

**Direction:** Ember -> React

```tsx
// Counter.tsx
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  const double = count * 2;

  return (
    <>
      <p>
        {count} (double: {double})
      </p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        +1
      </button>
    </>
  );
}
```

### Why

- `@tracked count` -> `useState`: React stores state per component instance and re-renders when the setter runs. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#tracked-to-usestate)
- getter `double` -> value computed during render: it recalculates on every render, so no extra state or effect is needed. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#derived-values)
- `this.count++` -> `setCount((c) => c + 1)`: the updater form reads the latest value even when several updates are batched. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/tracked-to-usestate/#updates)
- `{{on "click"}}` -> `onClick`: event handlers are plain props in JSX; no modifier import needed.

_AI-generated, review before use._
````

## Example 2: React -> Ember

Pasted snippet:

```tsx
import { useQuery } from '@tanstack/react-query';

type User = { id: string; name: string };

export function UserList({ team }: { team: string }) {
  const { data, isPending } = useQuery({
    queryKey: ['users', team],
    queryFn: ({ signal }) =>
      fetch(`/api/users?team=${team}`, { signal }).then((r) => r.json() as Promise<User[]>),
  });
  if (isPending) return <p>Loading...</p>;
  return (
    <ul>
      {data?.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
```

Reply:

````md
**Direction:** React -> Ember

```gts
// user-list.gts
import Component from '@glimmer/component';
import { service } from '@ember/service';
import { task } from 'ember-concurrency';
import { query } from '@ember-data/json-api/request';
import type Store from '@ember-data/store';
import type Owner from '@ember/owner';

interface Signature {
  Args: { team: string };
}

export default class UserList extends Component<Signature> {
  @service declare store: Store;

  loadUsers = task(async () => {
    const { content } = await this.store.request(query('user', { team: this.args.team }));
    return content.data;
  });

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    this.loadUsers.perform();
  }

  <template>
    {{#if this.loadUsers.isRunning}}
      <p>Loading...</p>
    {{else}}
      <ul>
        {{#each this.loadUsers.lastSuccessful.value key="id" as |u|}}
          <li>{{u.name}}</li>
        {{/each}}
      </ul>
    {{/if}}
  </template>
}
```

### Why

- `useQuery` list -> `store.request(query(...))`: Ember Data builds the request and caches records in the store. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/queries/#list-queries)
- `isPending` -> `task.isRunning`: the task's derived state replaces the query status flags. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#running-state)
- abort via `signal` -> task cancellation: ember-concurrency cancels the running task when the component is destroyed. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/tasks-overview/#cancellation)
- query key `['users', team]` -> no query cache: if `@team` changes, re-run the task; a route `model()` hook is the usual home for this. [Read more](https://scardinoandrea.github.io/ember-to-react/docs/queries/#route-loading)

_AI-generated, review before use._
````
