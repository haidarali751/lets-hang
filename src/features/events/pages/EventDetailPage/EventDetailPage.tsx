import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabaseEventService } from '../../../../services/supabase/supabaseEvents.service';
import { Event } from '../../types';
import { FiCalendar, FiMapPin, FiDollarSign, FiUsers, FiArrowLeft } from 'react-icons/fi';
import styles from './EventDetailPage.module.css';

export const EventDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEvent = async () => {
            if (!id) {
                setError('Event ID is missing');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const eventData = await supabaseEventService.getEventById(id);

                if (!eventData) {
                    setError('Event not found');
                } else {
                    setEvent(eventData);
                }
            } catch (err) {
                console.error('Error fetching event:', err);
                setError('Failed to load event');
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Loading event...</p>
                </div>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <h1>😕 Oops!</h1>
                    <p>{error || 'Event not found'}</p>
                    <button onClick={() => navigate('/')} className={styles.backButton}>
                        <FiArrowLeft /> Go Back
                    </button>
                </div>
            </div>
        );
    }

    const backgroundColor = event.theme?.isImage
        ? `url(${event.theme.background})`
        : event.theme?.background || '#ffffff';

    return (
        <div
            className={styles.container}
            style={{
                background: event.theme?.isImage ? backgroundColor : backgroundColor,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
            }}
        >
            <div className={styles.content}>
                <button onClick={() => navigate('/')} className={styles.backBtn}>
                    <FiArrowLeft /> Back
                </button>

                {event.status === 'draft' && (
                    <div className={styles.draftBadge}>
                        📝 DRAFT
                    </div>
                )}

                <div className={styles.eventCard}>
                    {event.coverImage && (
                        <div className={styles.coverImage}>
                            <img src={event.coverImage} alt={event.name} />
                        </div>
                    )}

                    <div className={styles.eventHeader}>
                        <h1 className={styles.eventTitle}>{event.name}</h1>
                        {event.description && (
                            <p className={styles.eventDescription}>{event.description}</p>
                        )}
                    </div>

                    <div className={styles.eventDetails}>
                        <div className={styles.detailItem}>
                            <FiCalendar className={styles.icon} />
                            <div>
                                <div className={styles.detailLabel}>When</div>
                                <div className={styles.detailValue}>{formatDate(event.startDateTime)}</div>
                                {event.endDateTime && (
                                    <div className={styles.detailValue}>to {formatDate(event.endDateTime)}</div>
                                )}
                            </div>
                        </div>

                        <div className={styles.detailItem}>
                            <FiMapPin className={styles.icon} />
                            <div>
                                <div className={styles.detailLabel}>Where</div>
                                <div className={styles.detailValue}>{event.location}</div>
                            </div>
                        </div>

                        {event.costPerPerson !== undefined && event.costPerPerson !== null && (
                            <div className={styles.detailItem}>
                                <FiDollarSign className={styles.icon} />
                                <div>
                                    <div className={styles.detailLabel}>Cost</div>
                                    <div className={styles.detailValue}>
                                        {event.costPerPerson === 0 ? 'Free' : `$${event.costPerPerson} per person`}
                                    </div>
                                </div>
                            </div>
                        )}

                        {event.capacity && (
                            <div className={styles.detailItem}>
                                <FiUsers className={styles.icon} />
                                <div>
                                    <div className={styles.detailLabel}>Capacity</div>
                                    <div className={styles.detailValue}>{event.capacity} people</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {event.gallery && event.gallery.length > 0 && (
                        <div className={styles.gallery}>
                            <h2 className={styles.sectionTitle}>Gallery</h2>
                            <div className={styles.galleryGrid}>
                                {event.gallery.map((image, index) => (
                                    <div key={index} className={styles.galleryItem}>
                                        <img src={image} alt={`Gallery ${index + 1}`} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {event.links && event.links.length > 0 && (
                        <div className={styles.links}>
                            <h2 className={styles.sectionTitle}>Links</h2>
                            <div className={styles.linksList}>
                                {event.links.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.link}
                                    >
                                        {link.title || link.url}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className={styles.hostInfo}>
                        <p>Hosted by: {event.hostPhone}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
