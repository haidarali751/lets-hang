import { useState } from 'react';
import { supabaseEventService } from '../../../../services/supabase/supabaseEvents.service';
import { Event } from '../../types';
import { EventCard } from '../../components/EventCard';
import { Input, Button } from '../../../../components/ui';
import { FiPhone, FiPlus } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import styles from './MyEventsPage.module.css';

export const MyEventsPage = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState<'all' | 'draft' | 'live'>('all');
    const [hasSearched, setHasSearched] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleLoadEvents = async () => {
        if (!phone || phone.length < 10) {
            setMessage({ type: 'error', text: 'Please enter a valid phone number (10+ digits)' });
            return;
        }

        setLoading(true);
        setMessage(null);
        setHasSearched(true);

        try {
            const fetchedEvents = await supabaseEventService.getEventsByPhone(phone);
            setEvents(fetchedEvents);

            if (fetchedEvents.length === 0) {
                setMessage({ type: 'error', text: 'No events found for this phone number' });
            }
        } catch (error) {
            console.error('Error loading events:', error);
            setMessage({ type: 'error', text: 'Failed to load events. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await supabaseEventService.deleteEvent(id);
            setEvents(events.filter(e => e.id !== id));
            setMessage({ type: 'success', text: 'Event deleted successfully!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            console.error('Error deleting event:', error);
            setMessage({ type: 'error', text: 'Failed to delete event' });
        }
    };

    const handleCopyLink = (id: string) => {
        const link = `${window.location.origin}/event/${id}`;
        navigator.clipboard.writeText(link);
        setMessage({ type: 'success', text: 'Link copied to clipboard!' });
        setTimeout(() => setMessage(null), 2000);
    };

    const filteredEvents = events.filter(event => {
        if (filter === 'all') return true;
        return event.status === filter;
    });

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <header className={styles.header}>
                    <div className={styles.headerTop}>
                        <h1 className={styles.title}>My Events</h1>
                        <Button
                            variant="primary"
                            icon={<FiPlus />}
                            onClick={() => navigate('/')}
                        >
                            Create New Event
                        </Button>
                    </div>
                    <p className={styles.subtitle}>Manage all your events in one place</p>
                </header>

                <div className={styles.searchSection}>
                    <div className={styles.phoneInput}>
                        <Input
                            placeholder="Enter your phone number"
                            icon={<FiPhone />}
                            value={phone}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                const value = e.target.value.replace(/[^0-9]/g, '');
                                setPhone(value);
                            }}
                            type="tel"
                            maxLength={15}
                        />
                    </div>
                    <Button
                        variant="primary"
                        onClick={handleLoadEvents}
                        disabled={loading || phone.length < 10}
                        className={styles.loadBtn}
                    >
                        {loading ? 'Loading...' : 'Load My Events'}
                    </Button>
                </div>

                {message && (
                    <div className={`${styles.message} ${styles[message.type]}`}>
                        {message.text}
                    </div>
                )}

                {hasSearched && events.length > 0 && (
                    <>
                        <div className={styles.filters}>
                            <button
                                className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All ({events.length})
                            </button>
                            <button
                                className={`${styles.filterBtn} ${filter === 'draft' ? styles.active : ''}`}
                                onClick={() => setFilter('draft')}
                            >
                                Drafts ({events.filter(e => e.status === 'draft').length})
                            </button>
                            <button
                                className={`${styles.filterBtn} ${filter === 'live' ? styles.active : ''}`}
                                onClick={() => setFilter('live')}
                            >
                                Live ({events.filter(e => e.status === 'live').length})
                            </button>
                        </div>

                        <div className={styles.eventsGrid}>
                            {filteredEvents.map(event => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    onDelete={handleDelete}
                                    onCopyLink={handleCopyLink}
                                />
                            ))}
                        </div>

                        {filteredEvents.length === 0 && (
                            <div className={styles.empty}>
                                <p>No {filter !== 'all' ? filter : ''} events found</p>
                            </div>
                        )}
                    </>
                )}

                {hasSearched && events.length === 0 && !loading && (
                    <div className={styles.empty}>
                        <div className={styles.emptyIcon}>📅</div>
                        <h3>No Events Yet</h3>
                        <p>You haven't created any events with this phone number.</p>
                        <Button
                            variant="primary"
                            icon={<FiPlus />}
                            onClick={() => navigate('/')}
                            className={styles.createBtn}
                        >
                            Create Your First Event
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
