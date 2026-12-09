import Component from '@glimmer/component';
import Dialog from './dialog.gts';

export default class ConfirmDelete extends Component {
  <template>
    <Dialog>
      <:header><h2>Delete item?</h2></:header>
      <:body><p>This cannot be undone.</p></:body>
      <:footer><button type="button">Cancel</button></:footer>
    </Dialog>
  </template>
}
