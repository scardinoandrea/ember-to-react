---
id: effects
title: 'Lifecycle & destructors → effects'
summary: 'Effects synchronise a component with something outside React; they are not lifecycle hooks.'
kind: concept
match: partial
status: published
mapping:
  - {
      ember: 'constructor + `registerDestructor`',
      react: '`useEffect` with cleanup',
      strength: partial,
      anchor: setup-and-cleanup,
    }
  - {
      ember: '`willDestroy`',
      react: 'effect cleanup function',
      strength: partial,
      anchor: setup-and-cleanup,
    }
  - {
      ember: 'a modifier reacting to args',
      react: 'dependency array',
      strength: partial,
      anchor: dependencies,
    }
  - {
      ember: 'run once on insert',
      react: '`useEffect` with empty deps',
      strength: partial,
      anchor: run-once,
    }
  - {
      ember: 'fetching in a hook',
      react: '`useQuery`, not an effect',
      strength: none,
      anchor: not-for-data,
    }
keywords:
  ember: [registerDestructor, willDestroy, constructor, lifecycle, didInsertElement, destructors]
  react: [useEffect, cleanup, dependency array, side effect, synchronize, strict mode]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Template lifecycle, DOM, and modifiers',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-lifecycle-dom-and-modifiers/',
      }
    - {
        title: 'Ember API 6.12: registerDestructor',
        url: 'https://api.emberjs.com/ember/6.12/functions/@ember%2Fdestroyable/registerDestructor',
      }
  react:
    - { title: 'React docs: useEffect', url: 'https://react.dev/reference/react/useEffect' }
    - {
        title: 'React docs: Synchronizing with Effects',
        url: 'https://react.dev/learn/synchronizing-with-effects',
      }
    - {
        title: 'React docs: You Might Not Need an Effect',
        url: 'https://react.dev/learn/you-might-not-need-an-effect',
      }
---

:::no-1to1
Ember gives you moments in a component's life: it is created, it is destroyed, and modifiers run when an element appears or an argument changes. React has no such moments. An effect says "keep this outside thing in step with these values" and React decides when to run it. Closest approach: write setup and cleanup together in one `useEffect`, and list what it reads in the dependency array.
:::

## Setup and cleanup travel together {#setup-and-cleanup}

In a Glimmer component you start outside work in the constructor, or in a modifier, and tear it down with `registerDestructor` or `willDestroy`. Setup and teardown live in different places, and you have to remember to pair them.

A React effect is one function. It does the setup and returns a function that undoes it. React calls the returned function before the effect runs again and when the component unmounts. Anything you would have put in a destructor goes into that return value.

## Dependencies replace "when" {#dependencies}

An Ember constructor runs once. If an argument changes later, nothing happens unless a modifier or a getter reads it. A React effect reads its values explicitly: the dependency array lists them, and React re-runs the effect, cleanup first, whenever one of them changes.

That is the real difference. You do not ask "was this the first render?" You ask "which values does this synchronisation depend on?" Props and state used inside the effect belong in the array, and the `react-hooks/exhaustive-deps` lint rule checks that for you.

## Running once {#run-once}

`useEffect(fn, [])` is the nearest thing to "run on insert and clean up on destroy". In development, React's [Strict Mode](https://react.dev/reference/react/StrictMode) mounts, unmounts and mounts every component once to prove the cleanup works. Ember has nothing like it, so the first time you see a "double effect" it looks like a bug. It is a test of your cleanup.

## Where each Ember moment went {#moments}

Most lifecycle questions have a plainer answer in React than an effect:

- **Initial values** you computed in the constructor go into `useState(initial)`.
- **Teardown** in `willDestroy` or a destructor goes into the cleanup return.
- **Reacting to a changed argument** is either a value derived during render, or an effect that lists the argument as a dependency.
- **A one-off DOM call** after insertion is a [ref and an effect](doc:modifiers-to-refs).

Ask first whether the work needs to be outside React at all. If it only produces a value for the screen, it is not an effect.

## Code {#code}

### A clock that stops when it leaves {#clock}

Both versions count seconds while the component is on screen and stop the timer when it goes away.

::pair{id=clock title="Clock with cleanup" ember="effects/clock.gts" ember-hbs="effects/hbs/clock.hbs+effects/hbs/clock.ts" react="effects/Clock.tsx"}

## Effects are not for data {#not-for-data}

The most common mistake from Ember developers is porting a `model()` hook, or a task that fetches, as `useEffect` plus `useState`. You then rebuild caching, race handling and cancellation by hand. Server data belongs in [queries](doc:queries). Effects are for the browser: timers, listeners, observers and third-party widgets. If the logic only derives a value from state, compute it during render instead. See [`@tracked` and getters](doc:tracked-to-usestate).

## Events belong in handlers {#events}

If something happens because the user clicked, do the work in the click handler, as you would in an Ember action. An effect is for work caused by the component being on screen or by its values changing. A common slip is setting a flag in a handler so that an effect can notice it and act, which hides the cause behind two steps.

The question to ask is why the code runs. "Because the user pressed save" is an event. "Because this chart must stay in sync with that data" is an effect. Keeping the two apart makes both easier to read, test and move to a [custom hook](doc:custom-hooks).

:::gotchas

1. **Treating `useEffect` as `didInsertElement`** — it also re-runs when dependencies change, so one-time logic runs again. Decide what the effect depends on, not when it runs.
2. **Skipping the cleanup function** — timers and listeners pile up, and Strict Mode's second mount exposes it. Return a function that undoes the setup.
3. **Leaving values out of the dependency array** — the effect keeps using old values from an earlier render. List everything it reads, or move the logic out.
4. **Fetching data in an effect** — you lose caching, deduplication and cancellation. Use `useQuery` for server data.
5. **Setting state in an effect to derive a value** — it costs an extra render and can drift. Compute the value during render.
   :::
