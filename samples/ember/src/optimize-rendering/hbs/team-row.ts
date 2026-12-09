import Component from '@glimmer/component';

interface Signature {
  Args: { id: number; name: string; onRemove: (id: number) => void };
}

export default class TeamRow extends Component<Signature> {}
