import { useState } from 'react';
import { FiCalendar, FiMapPin, FiDollarSign, FiSave, FiArrowRight } from 'react-icons/fi';
import { Input } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { CapacityModal } from '../../modals/CapacityModal';
import { PhotoGalleryModal } from '../../modals/PhotoGalleryModal';
import { LinksModal } from '../../modals/LinksModal';
import { DateTimeModal } from '../../modals/DateTimeModal';
import { LocationModal } from '../../modals/LocationModal';
import { CostModal } from '../../modals/CostModal';
import styles from './EventForm.module.css';
import { CreateEventDTO, EventLink } from '../../types';

interface EventFormProps {
    onSubmit: (data: CreateEventDTO) => void;
    formData: Partial<CreateEventDTO>;
    onChange: (field: keyof CreateEventDTO, value: any) => void;
}

export const EventForm: React.FC<EventFormProps> = ({ onSubmit, formData, onChange }) => {
    const [activeModal, setActiveModal] = useState<'capacity' | 'gallery' | 'links' | 'datetime' | 'location' | 'cost' | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.hostPhone || !formData.startDateTime || !formData.location) {
            alert('Please fill in all required fields');
            return;
        }
        onSubmit(formData as CreateEventDTO);
    };

    return (
        <>
            <form className={styles.form} onSubmit={handleSubmit} id="create-event-form">
                <div className={styles.headerInput}>
                    <input
                        type="text"
                        placeholder="Name your event *"
                        className={styles.titleInput}
                        value={formData.name}
                        onChange={(e) => onChange('name', e.target.value)}
                        required
                    />
                </div>

                <div className={styles.section}>
                    <div className={styles.phoneInputContainer}>
                        <Input
                            placeholder="Enter phone number *"
                            icon={<FiSave />}
                            value={formData.hostPhone}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                // Only allow numbers
                                const value = e.target.value.replace(/[^0-9]/g, '');
                                onChange('hostPhone', value);
                            }}
                            type="tel"
                            maxLength={15}
                            rightElement={<Button variant="icon" className={styles.arrowBtn} type="button"><FiArrowRight /></Button>}
                        />
                    </div>
                </div>

                <div className={styles.card}>
                    <div onClick={() => setActiveModal('datetime')} className={styles.clickableInput}>
                        <Input
                            label="Date and time *"
                            placeholder="Add date and time"
                            icon={<FiCalendar />}
                            type="text"
                            value={formData.startDateTime ? new Date(formData.startDateTime).toLocaleString() : ''}
                            readOnly
                        />
                    </div>
                    <div className={styles.divider} />
                    <div onClick={() => setActiveModal('location')} className={styles.clickableInput}>
                        <Input
                            label="Location *"
                            placeholder="Add location"
                            icon={<FiMapPin />}
                            value={formData.location || ''}
                            readOnly
                        />
                    </div>
                    <div className={styles.divider} />
                    <div onClick={() => setActiveModal('cost')} className={styles.clickableInput}>
                        <Input
                            label="Cost per person"
                            placeholder="Add cost"
                            icon={<FiDollarSign />}
                            type="text"
                            value={formData.costPerPerson ? `$${formData.costPerPerson}` : ''}
                            readOnly
                        />
                    </div>
                </div>

                <div className={styles.descriptionContainer}>
                    <textarea
                        className={styles.textarea}
                        placeholder="Describe your event"
                        rows={4}
                        value={formData.description}
                        onChange={(e) => onChange('description', e.target.value)}
                    />
                </div>

                <div className={styles.actionButtons}>
                    <Button
                        variant="secondary"
                        className={styles.actionBtn}
                        type="button"
                        onClick={() => setActiveModal('capacity')}
                    >
                        + Capacity {formData.capacity && `(${formData.capacity})`}
                    </Button>
                    <Button
                        variant="secondary"
                        className={styles.actionBtn}
                        type="button"
                        onClick={() => setActiveModal('gallery')}
                    >
                        + Photo gallery {formData.gallery && formData.gallery.length > 0 && `(${formData.gallery.length})`}
                    </Button>
                    <Button
                        variant="secondary"
                        className={styles.actionBtn}
                        type="button"
                        onClick={() => setActiveModal('links')}
                    >
                        + Links {formData.links && formData.links.length > 0 && `(${formData.links.length})`}
                    </Button>
                    <span className={styles.showMore}>Show more</span>
                </div>
            </form>

            <DateTimeModal
                isOpen={activeModal === 'datetime'}
                onClose={() => setActiveModal(null)}
                currentDateTime={formData.startDateTime}
                onSave={(dateTime) => onChange('startDateTime', dateTime)}
            />

            <LocationModal
                isOpen={activeModal === 'location'}
                onClose={() => setActiveModal(null)}
                currentLocation={formData.location}
                onSave={(location) => onChange('location', location)}
            />

            <CostModal
                isOpen={activeModal === 'cost'}
                onClose={() => setActiveModal(null)}
                currentCost={formData.costPerPerson}
                onSave={(cost) => onChange('costPerPerson', cost)}
            />

            <CapacityModal
                isOpen={activeModal === 'capacity'}
                onClose={() => setActiveModal(null)}
                currentCapacity={formData.capacity}
                onSave={(capacity) => onChange('capacity', capacity)}
            />

            <PhotoGalleryModal
                isOpen={activeModal === 'gallery'}
                onClose={() => setActiveModal(null)}
                currentGallery={formData.gallery || []}
                onSave={(gallery) => onChange('gallery', gallery)}
            />

            <LinksModal
                isOpen={activeModal === 'links'}
                onClose={() => setActiveModal(null)}
                currentLinks={formData.links || []}
                onSave={(links: EventLink[]) => onChange('links', links)}
            />
        </>
    );
};
