import type { TOC } from '@ember/component/template-only';

interface Signature {
  Args: { src: string; alt: string; width: number; height: number };
}

// width and height let the browser reserve the space before the file arrives.
const Avatar: TOC<Signature> = <template>
  <img
    src={{@src}}
    alt={{@alt}}
    width={{@width}}
    height={{@height}}
    loading="lazy"
    decoding="async"
  />
</template>;

export default Avatar;
