export interface Violation {
    id: string;
    title: string;
    description?: string;
    photoUrl: string;
    latitude?: number;
    longitude?: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateViolationData {
    title: string;
    description?: string;
    photoUrl: string;
    latitude?: number;
    longitude?: number;
}

export interface UpdateViolationData {
    title?: string;
    description?: string;
    photoUrl?: string;
    latitude?: number;
    longitude?: number;
}
