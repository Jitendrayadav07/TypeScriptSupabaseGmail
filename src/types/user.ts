export interface User {
    id: string;
    google_id: string;
    email: string;
    name: string;
    avatar_url?: string;
    created_at?: Date;
    updated_at?: Date;
}

export interface GoogleProfile {
    id: string;
    displayName: string;
    emails?: { value: string; verified: boolean }[];
    photos?: { value: string }[];
    provider: string;
}

export interface AuthTokenPayload {
    id: string;
    email: string;
}
