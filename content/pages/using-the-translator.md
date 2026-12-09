---
id: using-the-translator
title: 'Getting good translations'
summary: 'How to scope a snippet, keep private code out, read the explanation bullets and check what the translator gives back.'
kind: guide
status: published
keywords:
  ember: [translate, translator, snippet, glint, signature, 'template tag']
  react: [translate, translator, snippet, typescript, props, 'explanation bullets']
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Template tag format',
        url: 'https://guides.emberjs.com/v6.12.0/components/template-tag-format/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - { title: 'React docs: Thinking in React', url: 'https://react.dev/learn/thinking-in-react' }
    - { title: 'React docs: Describing the UI', url: 'https://react.dev/learn/describing-the-ui' }
---

## What the translator gives you {#what-you-get}

The `/ember-to-react:translate` command takes a small snippet and returns the same behaviour in the other framework, plus three to six bullets that explain each mapping. It works in both directions: Ember to React, and React to Ember. Each bullet links to a section of these docs, so the explanation is a starting point for reading, not a replacement for it.

Think of it as a colleague who knows both frameworks, and who is fast but not infallible. It runs only when you call it. It does not browse the web and it does not edit your files. The Translator page of this site, at `/translator/`, shows how to install the plugin and gives starter prompts.

## Scope the snippet {#scope}

Send one component, one helper or one function at a time. A short, complete unit translates well, because the bullets can name every construct in it. A whole file with five components produces a long answer where details get lost.

Include everything the unit needs to be understood. For an Ember component that means the class and its template together, and the Glint signature if you have one. For a React component, send the props interface. Types tell the translator which values are numbers, which are optional and which are callbacks, and that removes most guesses.

Say which direction you want and which versions you use, such as Ember Octane 6.12 and React 19. If data loading is involved, mention it. The translator maps Ember Data reads to TanStack Query, and the answer is better when it knows that is what the code does.

## Keep private code out {#private}

Anything you paste is sent to the model like any other prompt. Before you send a snippet, remove what should not leave your machine: secrets, tokens, internal URLs, customer data, and names that identify your company or product. Rename internal components to neutral ones such as `UserCard`, and replace real endpoints with `/api/users`.

This costs nothing, because the translation depends on structure, not on names. If a snippet only makes sense with private context, translate a simplified version of it and apply the mapping to the real code yourself.

## Read the bullets {#bullets}

Each bullet has the same shape: the Ember concept, an arrow, the React concept, and a short reason. For example, "`@tracked count` → `useState`: React re-runs the component when state is set." Read the bullets before the code. They tell you what changed and why, so you can review the result with the right questions in mind.

Follow the link on any bullet you do not recognise. When there is no one-to-one match, the translator should say so, and so do the docs pages it links to, such as [tasks](doc:tasks-overview) or [queries](doc:queries). Treat those bullets as the places to look hardest.

## Check the result {#check}

Run the output before you trust it. Type-check it, lint it and run the tests that cover the original. Then read it for the usual traps: server data fetched in `useEffect` instead of a query, a missing `key` on a list, state that is mutated in place, and effects that do work an event handler should do.

If something looks wrong, ask a follow-up with the specific symptom and the error text. Small corrections to a scoped snippet usually work better than starting again.

:::gotchas

1. **Pasting a whole file or feature** — the answer becomes generic and details drop out. Send one component or function, with its types.
2. **Leaving out the signature or props type** — the translator guesses argument shapes. Include the Glint signature or the TypeScript interface.
3. **Leaving private details in the snippet** — names, tokens and customer data leave your machine. Replace them with neutral names before you send it.
4. **Accepting data fetching inside `useEffect`** — you lose caching and cancellation. Ask for TanStack Query or a route loader.
5. **Trusting the output without running it** — plausible code can still change behaviour. Type-check it, run the tests and compare with the original.
6. **Skipping the "no one-to-one" bullets** — they mark structural differences. Read them first, then follow their links.
   :::
