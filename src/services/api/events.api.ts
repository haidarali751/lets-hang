import { Event, CreateEventDTO, UpdateEventDTO } from '../../features/events/types';

export interface IEventService {
    createEvent(event: CreateEventDTO): Promise<Event>;
    getEvent(id: string): Promise<Event | null>;
    updateEvent(id: string, event: UpdateEventDTO): Promise<Event>;
    uploadImage(file: File): Promise<string>;
}
