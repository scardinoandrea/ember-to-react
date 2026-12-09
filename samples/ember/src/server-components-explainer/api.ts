export interface User {
  id: number;
  name: string;
}

export async function listUsers(): Promise<User[]> {
  return [
    { id: 1, name: 'Ada' },
    { id: 2, name: 'Grace' },
  ];
}
