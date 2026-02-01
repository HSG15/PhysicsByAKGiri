export interface Resource {
    id: string;
    _id?: string; // MongoDB ID
    title: string;
    type: 'note' | 'question_bank' | 'image';
    url: string; // URL to the file
    isImportant?: boolean;
    createdAt: string;
}

export interface Topic {
    id: string;
    title: string;
    description?: string;
    resources: Resource[];
}

export interface Batch {
    id: string;
    name: string; // e.g., "+2 2nd Year"
    description: string;
    year: string; // e.g., "2025-26"
    topics: Topic[];
}
