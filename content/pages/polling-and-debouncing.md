---
id: polling-and-debouncing
title: 'Polling & debouncing'
summary: 'Timeout loops become `refetchInterval`, and debounced tasks become a timer you clear in a handler.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: '`while` loop + `timeout`',
      react: '`refetchInterval`',
      strength: direct,
      anchor: polling,
    }
  - {
      ember: 'poll stops on destroy',
      react: 'poll stops on unmount',
      strength: direct,
      anchor: polling-lifetime,
    }
  - {
      ember: '`timeout` in `restartable`',
      react: '`setTimeout` + `clearTimeout`',
      strength: partial,
      anchor: debouncing,
    }
  - {
      ember: 'debounced search term',
      react: 'debounced value',
      strength: partial,
      anchor: debounced-value,
    }
keywords:
  ember: [timeout, polling, debounce, throttle, restartableTask, while true, setInterval]
  react: [refetchInterval, refetchIntervalInBackground, setTimeout, clearTimeout, debounce, useRef]
refs:
  ember:
    - {
        title: 'ember-concurrency: Task function syntax',
        url: 'https://ember-concurrency.com/docs/task-function-syntax',
      }
    - {
        title: 'ember-concurrency: Autocomplete example',
        url: 'https://ember-concurrency.com/docs/examples/autocomplete',
      }
  react:
    - {
        title: 'TanStack Query: useQuery reference',
        url: 'https://tanstack.com/query/latest/docs/framework/react/reference/useQuery',
      }
    - {
        title: 'React docs: Synchronizing with Effects',
        url: 'https://react.dev/learn/synchronizing-with-effects',
      }
    - { title: 'React docs: useRef', url: 'https://react.dev/reference/react/useRef' }
---

:::no-1to1
In ember-concurrency, polling and debouncing are the same trick: a task that awaits `timeout`. React splits them. Polling is a setting on a query, because the repeat is part of fetching. Debouncing has no home in React or TanStack Query, so you write a timer yourself. Closest approach: use `refetchInterval` for repeated reads, and a cleared `setTimeout` for everything that waits for a pause.
:::

## Polling is a query option {#polling}

An Ember poll is a task with a loop: fetch, `await timeout(5000)`, repeat. You also write the stop condition and decide where the task starts.

With TanStack Query you set `refetchInterval` to a number of milliseconds and the query refetches on that schedule. To stop when the work is finished, pass a function instead of a number. It receives the query, so you can look at `query.state.data` and return `false` to stop. The first fetch still happens straight away, as in the task version.

## Where a poll stops {#polling-lifetime}

A task poll runs until the host object is destroyed, because the task is cancelled with it. A query poll lives as long as at least one component is using the query. When the last one unmounts, the interval stops.

By default polling also pauses while the browser tab is in the background, and resumes when the tab comes back. Set `refetchIntervalInBackground: true` if you need it to continue. A `while` loop in a task keeps going in a hidden tab unless you add that check yourself.

## Debouncing is a timer you own {#debouncing}

The task idiom is `restartableTask` with `await timeout(800)` first. Each new call cancels the previous one, so only a call that sees 800 ms of quiet gets through to the real work.

React has no equivalent object, so use the browser timer. Keep the timer id in a ref, clear it on every event, start a new one, and clear it again when the component unmounts. The sample below does this for an autosave, where the debounce guards an action.

## Debouncing a value {#debounced-value}

A debounced search box does not guard an action. It feeds a value into a query. There the timer belongs in a small hook that returns the input's value after it has stopped changing for a while. The query key uses that returned value, so nothing is fetched until typing pauses.

You can write that hook with state, an effect and a `setTimeout` whose cleanup clears it. [Debounced search that stays responsive](doc:responsive-search) builds it and compares it with `useDeferredValue`. A debounced value is a good fit when requests cost money or the server is slow. When the cost is rendering, deferral is the better tool.

## Code {#code}

### Poll until a job is done {#job-status}

Both versions fetch a job's status every five seconds and stop when it reads `done`.

::pair{id=job-status title="Poll a job status" ember="polling-and-debouncing/job-status.gts" ember-hbs="polling-and-debouncing/hbs/job-status.hbs+polling-and-debouncing/hbs/job-status.ts" react="polling-and-debouncing/JobStatus.tsx"}

### Save 800 ms after typing stops {#autosave}

Both versions wait for a pause in typing and then save the latest text.

::pair{id=autosave title="Debounced autosave" ember="polling-and-debouncing/autosave.gts" ember-hbs="polling-and-debouncing/hbs/autosave.hbs+polling-and-debouncing/hbs/autosave.ts" react="polling-and-debouncing/Autosave.tsx"}

The Ember task is restarted by every keystroke, and a restart cancels the wait. In React the `clearTimeout` call plays that part.

:::gotchas

1. **Writing a polling loop in `useEffect`** — you take on cleanup, overlapping requests and tab visibility by hand. Set `refetchInterval` on the query.
2. **Expecting `refetchInterval` to run in a hidden tab** — it pauses there by default. Turn on `refetchIntervalInBackground` only when you must.
3. **Storing the timer id in `useState`** — setting it re-renders and the handler may read an old value. Keep it in a ref.
4. **Skipping the unmount cleanup for a debounce timer** — the callback fires after the component is gone. Clear the timer in an effect cleanup.
5. **Reaching for `useDeferredValue` as a debounce** — it defers rendering, not requests, and has no delay. See [Tasks: where each part goes](doc:tasks-overview).
   :::
