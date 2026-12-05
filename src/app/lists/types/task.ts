export interface ITask {
    id: number;
    title: string;
    description: string | null;
    completed: boolean;
    priority: string;
    category: string;
    createdAt: string; // date
    updatedAt: string; // date
}
