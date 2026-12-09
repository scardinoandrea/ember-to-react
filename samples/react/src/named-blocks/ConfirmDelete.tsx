import { Dialog } from './Dialog';

export function ConfirmDelete() {
  return (
    <Dialog
      header={<h2>Delete item?</h2>}
      body={<p>This cannot be undone.</p>}
      footer={<button type="button">Cancel</button>}
    />
  );
}
