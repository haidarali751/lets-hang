export interface EventTheme {
    background: string; // Hex color or image URL
    isImage: boolean;
    textColor: string;
}

export interface EventLink {
    title: string;
    url: string;
}

export interface Event {
    id: string;
    name: string;
    hostPhone: string;
    startDateTime: string; // ISO string
    endDateTime?: string; // ISO string
    location: string;
    costPerPerson?: number;
    description: string;
    capacity?: number;
    gallery: string[]; // URLs
    links: EventLink[];
    theme: EventTheme;
    coverImage?: string; // URL
    status: 'draft' | 'live';
    createdAt: string;
    updatedAt: string;
}

export type CreateEventDTO = Omit<Event, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateEventDTO = Partial<CreateEventDTO>;
