import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';
import type ErrorController from './error.ts';

// #region show
const ErrorTemplate: TOC<{ Args: { controller: ErrorController } }> = <template>
  <p role="alert">Could not load the user.</p>
  <button type="button" {{on "click" @controller.retry}}>Retry</button>
</template>;

export default ErrorTemplate;
// #endregion
