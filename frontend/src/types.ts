export interface Task {
  id: number;
  username: string;
  email: string;
  text: string;
  done: boolean;
  editedByAdmin: boolean;
  createdAt: string;
}
