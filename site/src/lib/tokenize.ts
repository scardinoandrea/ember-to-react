// Ember-aware search tokenizer, shared by the index build (tools/content) and the site.
// "@tracked" -> "tracked", "{{#each}}" -> "each", "counter.gts" -> "counter", "gts".
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}
