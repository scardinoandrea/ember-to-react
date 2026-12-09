import { modifier } from 'ember-modifier';

const autofocus = modifier((element) => {
  element.focus();
  const onKey = (event) => {
    if (event.key === 'Escape') element.blur();
  };
  element.addEventListener('keydown', onKey);
  return () => element.removeEventListener('keydown', onKey);
});

<template>
  <label>
    Reply
    <textarea {{autofocus}}></textarea>
  </label>
</template>
