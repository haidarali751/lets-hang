import { supabase } from '../../lib/supabase';
import { Event, CreateEventDTO, UpdateEventDTO } from '../../features/events/types';

const EVENTS_TABLE = 'events';

class SupabaseEventService {
    /**
     * Create a new event (draft or live)
     */
    async createEvent(eventData: CreateEventDTO): Promise<Event> {
        try {
            // Don't send created_at, updated_at, or id - let database generate them
            const newEvent = {
                ...eventData,
                status: 'draft',
            };

            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .insert([newEvent])
                .select()
                .single();

            if (error) throw error;

            return this.mapToEvent(data);
        } catch (error) {
            console.error('Error creating event:', error);
            throw new Error('Failed to create event');
        }
    }

    /**
     * Get event by ID
     */
    async getEventById(id: string): Promise<Event | null> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                if (error.code === 'PGRST116') return null; // Not found
                throw error;
            }

            return this.mapToEvent(data);
        } catch (error) {
            console.error('Error getting event:', error);
            throw new Error('Failed to get event');
        }
    }

    /**
     * Get draft by phone number
     */
    async getDraftByPhone(phone: string): Promise<Event | null> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .select('*')
                .eq('hostPhone', phone)
                .eq('status', 'draft')
                .order('updated_at', { ascending: false })
                .limit(1)
                .maybeSingle();

            if (error) {
                console.error('Error in getDraftByPhone:', error);
                return null;
            }

            if (!data) return null;

            return this.mapToEvent(data);
        } catch (error) {
            console.error('Error getting draft:', error);
            return null;
        }
    }

    /**
     * Save draft (create or update)
     */
    async saveDraft(phone: string, eventData: Partial<CreateEventDTO>): Promise<Event> {
        try {
            // Check if draft exists
            const existingDraft = await this.getDraftByPhone(phone);

            if (existingDraft) {
                // Update existing draft
                return await this.updateEvent(existingDraft.id, eventData);
            } else {
                // Create new draft
                return await this.createEvent({
                    ...eventData,
                    hostPhone: phone,
                } as CreateEventDTO);
            }
        } catch (error) {
            console.error('Error saving draft:', error);
            throw new Error('Failed to save draft');
        }
    }

    /**
     * Update event
     */
    async updateEvent(id: string, updates: UpdateEventDTO): Promise<Event> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .update({
                    ...updates,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;

            return this.mapToEvent(data);
        } catch (error) {
            console.error('Error updating event:', error);
            throw new Error('Failed to update event');
        }
    }

    /**
     * Publish event (change status from draft to live)
     */
    async publishEvent(id: string): Promise<Event> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .update({
                    status: 'live',
                    updated_at: new Date().toISOString(),
                })
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;

            return this.mapToEvent(data);
        } catch (error) {
            console.error('Error publishing event:', error);
            throw new Error('Failed to publish event');
        }
    }

    /**
     * Delete event
     */
    async deleteEvent(id: string): Promise<void> {
        try {
            const { error } = await supabase
                .from(EVENTS_TABLE)
                .delete()
                .eq('id', id);

            if (error) throw error;
        } catch (error) {
            console.error('Error deleting event:', error);
            throw new Error('Failed to delete event');
        }
    }

    /**
     * Get all live events
     */
    async getAllEvents(): Promise<Event[]> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .select('*')
                .eq('status', 'live')
                .order('created_at', { ascending: false });

            if (error) throw error;

            return data.map(this.mapToEvent);
        } catch (error) {
            console.error('Error getting events:', error);
            throw new Error('Failed to get events');
        }
    }

    /**
     * Get all events (drafts + live) by phone number
     */
    async getEventsByPhone(phone: string): Promise<Event[]> {
        try {
            const { data, error } = await supabase
                .from(EVENTS_TABLE)
                .select('*')
                .eq('hostPhone', phone)
                .order('updated_at', { ascending: false });

            if (error) throw error;

            return data.map(this.mapToEvent);
        } catch (error) {
            console.error('Error getting events by phone:', error);
            throw new Error('Failed to get events');
        }
    }

    /**
     * Map database row to Event type
     */
    private mapToEvent(data: any): Event {
        return {
            id: data.id,
            name: data.name,
            hostPhone: data.hostPhone,
            startDateTime: data.startDateTime,
            endDateTime: data.endDateTime,
            location: data.location,
            costPerPerson: data.costPerPerson,
            description: data.description,
            capacity: data.capacity,
            gallery: data.gallery || [],
            links: data.links || [],
            theme: data.theme || { background: '#ffffff', isImage: false, textColor: '#000000' },
            coverImage: data.coverImage,
            status: data.status,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
        };
    }
}

export const supabaseEventService = new SupabaseEventService();
