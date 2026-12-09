---
id: images
title: 'Images without layout jumps'
summary: 'Preload images with Suspense so content does not jump when they arrive.'
kind: concept
match: none
status: published
mapping:
  - {
      ember: '`img` with `width` and `height`',
      react: '`img` with `width` and `height`',
      strength: direct,
      anchor: reserve-space,
    }
  - {
      ember: '`{{on "load"}}` + tracked flag',
      react: '`Suspense` + `use`',
      strength: partial,
      anchor: wait-for-load,
    }
  - {
      ember: 'preload link in `head`',
      react: '`preload()` from `react-dom`',
      strength: partial,
      anchor: preload,
    }
keywords:
  ember: [img, image, on load, layout shift, CLS, preload, lazy]
  react: [img, Suspense, use, preload, layout shift, CLS, Image, loading lazy]
refs:
  ember:
    - {
        title: 'Ember Guides 6.12: Handling events',
        url: 'https://guides.emberjs.com/v6.12.0/components/handling-events/',
      }
    - {
        title: 'Ember Guides 6.12: Component state and actions',
        url: 'https://guides.emberjs.com/v6.12.0/components/component-state-and-actions/',
      }
  react:
    - { title: 'React docs: <img>', url: 'https://react.dev/reference/react-dom/components/img' }
    - { title: 'React docs: preload', url: 'https://react.dev/reference/react-dom/preload' }
    - { title: 'React docs: use', url: 'https://react.dev/reference/react/use' }
    - { title: 'React docs: Suspense', url: 'https://react.dev/reference/react/Suspense' }
---

:::no-1to1
Neither framework has an image feature. A layout jump is a browser matter: the page moves when a file arrives, because the browser did not know its size. The first fix is the same in both and ports unchanged. React adds one optional step, which is to suspend until an image is ready so a whole region appears at once. Closest approach: give every image a width and height, and use Suspense only for images that must not pop in.
:::

## Reserve the space {#reserve-space}

When an `<img>` has no size, the browser lays out the text around it as if it were empty. When the file arrives, everything below shifts. If you set the `width` and `height` attributes to the file's real pixel size, the browser works out the aspect ratio and keeps a box of the right proportions from the first paint.

This works the same in a Glimmer template and in JSX, because both just produce an `<img>` element. Nothing React-specific is needed, so port this habit first and expect it to fix most of the problem.

## Wait for the image {#wait-for-load}

Sometimes a reserved empty box is not enough. A profile header with a half-loaded photo looks worse than a calm placeholder. The two ecosystems solve it differently.

In Ember you listen for the `load` event with `{{on "load"}}`, set a tracked flag, and use it to hide the image until then.

React can wait before it shows the region at all. An image is not server data, so there is no query for it. Instead you make a promise that resolves when a hidden `Image` object has loaded the file, and you read it with `use`. The component suspends, the boundary shows a placeholder of the same size, and the real `<img>` appears at once, because the browser already has the file.

## Start early {#preload}

Waiting is faster when the download starts sooner. In Ember you can add a `<link rel="preload">` to the document. React has `preload(url, { as: 'image' })` in `react-dom`. You can call it from a loader or an event handler, such as hover on a link, to warm the cache before the component renders.

## Which tool to use {#choose}

Most pages need only the size attributes. They cost nothing, work before any script runs, and keep working if JavaScript fails. Add the reveal step when a half-drawn image would look bad, such as a hero photo or a gallery tile.

Suspending has a price. A boundary hides its content until every suspended child is ready, so one slow image holds back everything inside the same boundary. Give each important image its own boundary, or keep the boundary tight around the picture and its caption. Treat preloading as a tuning step for images you know the user will need next, not as a default for every `<img>`.

A plain `<img>` does not suspend by itself, so the sample builds the wait by hand. Keep that helper small and in one place.

## Code {#code}

### Reserve the space {#avatar}

The same component on both sides. Both set the size attributes and let the browser delay offscreen images.

::pair{id=avatar title="An avatar that holds its space" ember="images/avatar.gts" ember-hbs="images/hbs/avatar.hbs+images/hbs/avatar.ts" react="images/Avatar.tsx"}

### Reveal when loaded {#photo}

Both keep the image's box in place until the file has loaded. Ember hides the `<img>` with a class that your CSS defines, for example `visibility: hidden`. React suspends and shows an empty placeholder of the same size.

::pair{id=photo title="Show the image when it is ready" ember="images/photo.gts" ember-hbs="images/hbs/photo.hbs+images/hbs/photo.ts" react="images/Photo.tsx"}

:::gotchas

1. **Leaving out `width` and `height`** — the page jumps when the file arrives. Set both to the real pixel size, and let CSS scale the image with `height: auto`.
2. **Adding `loading="lazy"` to the main image at the top of the page** — it starts loading late. Leave lazy loading for images below the fold.
3. **Creating the promise inside the component that calls `use`** — each render makes a new one and the component never settles. Keep the cache outside.
4. **Letting a failed image reject the promise** — the error boundary replaces the page for one broken URL. Resolve in both `onload` and `onerror`, as the sample does.
5. **Wrapping every image in a list with Suspense** — the region waits for the slowest file. Use it for a few important images only.
   :::
