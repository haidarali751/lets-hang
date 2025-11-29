import { v4 as uuidv4 } from 'uuid';
import { IEventService } from '../api/events.api';
import { Event, CreateEventDTO, UpdateEventDTO } from '../../features/events/types';

const STORAGE_KEY = 'lets_hang_events';

export class MockEventService implements IEventService {
    private getEvents(): Event[] {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    private saveEvents(events: Event[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    }

    async createEvent(dto: CreateEventDTO): Promise<Event> {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        const newEvent: Event = {
            ...dto,
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const events = this.getEvents();
        events.push(newEvent);
        this.saveEvents(events);

        return newEvent;
    }

    async getEvent(id: string): Promise<Event | null> {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const events = this.getEvents();
        return events.find((e) => e.id === id) || null;
    }

    async updateEvent(id: string, dto: UpdateEventDTO): Promise<Event> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        const events = this.getEvents();
        const index = events.findIndex((e) => e.id === id);

        if (index === -1) {
            throw new Error('Event not found');
        }

        const updatedEvent = {
            ...events[index],
            ...dto,
            updatedAt: new Date().toISOString(),
        };

        events[index] = updatedEvent;
        this.saveEvents(events);

        return updatedEvent;
    }

    async uploadImage(file: File): Promise<string> {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // In a real mock, we might convert to base64 to show it, 
        // but for now we can just return a fake URL or object URL
        return URL.createObjectURL(file);
    }
}

export const eventService = new MockEventService();
