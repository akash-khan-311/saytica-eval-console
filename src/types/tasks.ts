export interface Task {
  id: string;
  title: string;
  projectId?: string;
  projectName: string;
  clientId?: string;
  assignedTo: string | null;
  status: string;
}
