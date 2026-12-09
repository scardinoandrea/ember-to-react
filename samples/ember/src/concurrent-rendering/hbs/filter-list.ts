import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Signature {
  Args: { names: string[] };
}

export default class FilterList extends Component<Signature> {
  @tracked query = '';

  get matches(): string[] {
    const query = this.query.toLowerCase();
    return this.args.names.filter((name) => name.toLowerCase().includes(query));
  }

  updateQuery = (event: Event): void => {
    this.query = (event.target as HTMLInputElement).value;
  };
}
