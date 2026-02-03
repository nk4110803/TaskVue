
export interface Task {
    id: string;
    text: string;
    description: string;
    deadline: string;
    completed: boolean;
    isEdditing: boolean;
    ownerId: string | null;
    assignedTo: string | null;
}