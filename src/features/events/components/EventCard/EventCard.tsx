import { Event } from '../../types';
import { FiCalendar, FiMapPin, FiEye, FiEdit2, FiTrash2, FiCopy } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import styles from './EventCard.module.css';

interface EventCardProps {
    event: Event;
    onDelete: (id: string) => void;
    onCopyLink: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onDelete, onCopyLink }) => {
    const navigate = useNavigate();

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete "${event.name}"?`)) {
            onDelete(event.id);
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3 className={styles.title}>{event.name}</h3>
                <span className={`${styles.badge} ${styles[event.status]}`}>
                    {event.status === 'draft' ? '📝 DRAFT' : '✅ LIVE'}
                </span>
            </div>

            <div className={styles.details}>
                <div className={styles.detail}>
                    <FiCalendar className={styles.icon} />
                    <span>{formatDate(event.startDateTime)}</span>
                </div>
                <div className={styles.detail}>
                    <FiMapPin className={styles.icon} />
                    <span>{event.location}</span>
                </div>
            </div>

            {event.description && (
                <p className={styles.description}>{event.description}</p>
            )}

            <div className={styles.actions}>
                <button
                    onClick={() => navigate(`/event/${event.id}`)}
                    className={`${styles.btn} ${styles.btnView}`}
                    title="View Event"
                >
                    <FiEye /> View
                </button>
                <button
                    onClick={() => navigate(`/edit/${event.id}`)}
                    className={`${styles.btn} ${styles.btnEdit}`}
                    title="Edit Event"
                >
                    <FiEdit2 /> Edit
                </button>
                <button
                    onClick={() => onCopyLink(event.id)}
                    className={`${styles.btn} ${styles.btnCopy}`}
                    title="Copy Link"
                >
                    <FiCopy /> Copy
                </button>
                <button
                    onClick={handleDelete}
                    className={`${styles.btn} ${styles.btnDelete}`}
                    title="Delete Event"
                >
                    <FiTrash2 /> Delete
                </button>
            </div>
        </div>
    );
};
