import { useState, useEffect } from 'react';
import { FiImage, FiSave } from 'react-icons/fi';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PreviewCard } from '../../components/PreviewCard';
import { EventForm } from '../../components/EventForm';
import { CustomizationPanel } from '../../components/CustomizationPanel';
import { BackgroundPicker } from '../../modals/BackgroundPicker';
import { Button } from '../../../../components/ui';
import { supabaseEventService } from '../../../../services/supabase/supabaseEvents.service';
import { CreateEventDTO } from '../../types';
import styles from './CreateEventPage.module.css';

export const CreateEventPage = () => {
    const { id: eventId } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const isEditMode = !!eventId;

    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSavingDraft, setIsSavingDraft] = useState(false);
    const [appBackground, setAppBackground] = useState('linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)');
    const [currentEventId, setCurrentEventId] = useState<string | null>(eventId || null);
    const [draftLink, setDraftLink] = useState<string | null>(null);
    const [saveMessage, setSaveMessage] = useState<string | null>(null);

    const [formData, setFormData] = useState<Partial<CreateEventDTO>>({
        name: '',
        hostPhone: '',
        startDateTime: '',
        location: '',
        costPerPerson: undefined,
        description: '',
        gallery: [],
        links: [],
        theme: {
            background: '#ffffff',
            isImage: false,
            textColor: '#000000'
        }
    });

    // Load event for edit mode
    useEffect(() => {
        const loadEvent = async () => {
            // Only load if in edit mode and we have an ID
            if (isEditMode && eventId) {
                try {
                    const event = await supabaseEventService.getEventById(eventId);
                    if (event) {
                        setFormData({
                            name: event.name,
                            hostPhone: event.hostPhone,
                            startDateTime: event.startDateTime,
                            location: event.location,
                            costPerPerson: event.costPerPerson,
                            description: event.description,
                            capacity: event.capacity,
                            gallery: event.gallery,
                            links: event.links,
                            theme: event.theme,
                            coverImage: event.coverImage,
                        });
                        setCurrentEventId(event.id);
                        const link = `${window.location.origin}/event/${event.id}`;
                        setDraftLink(link);
                    }
                } catch (error) {
                    console.error('Error loading event:', error);
                    setSaveMessage('Failed to load event');
                }
            }
        };

        loadEvent();
    }, [eventId, isEditMode]);

    // Check if required fields are filled for draft
    const canSaveDraft = () => {
        return !!(
            formData.name &&
            formData.hostPhone &&
            formData.hostPhone.length >= 10 &&
            formData.startDateTime &&
            formData.location
        );
    };

    const handleSaveDraft = async () => {
        if (!canSaveDraft()) {
            alert('Please fill in all required fields: Name, Phone, Date & Time, and Location');
            return;
        }

        setIsSavingDraft(true);
        setSaveMessage(null);

        try {
            const savedEvent = await supabaseEventService.saveDraft(
                formData.hostPhone!,
                formData
            );

            setCurrentEventId(savedEvent.id);
            const link = `${window.location.origin}/event/${savedEvent.id}`;
            setDraftLink(link);
            setSaveMessage(`✓ Draft saved at ${new Date().toLocaleTimeString()}`);

            // Clear message after 3 seconds
            setTimeout(() => setSaveMessage(null), 3000);
        } catch (error) {
            console.error('Failed to save draft:', error);
            setSaveMessage('⚠️ Failed to save draft');
        } finally {
            setIsSavingDraft(false);
        }
    };

    const handleCreateEvent = async (data: CreateEventDTO) => {
        setIsSubmitting(true);
        try {
            let eventId = currentEventId;

            // If in edit mode, update existing event
            if (isEditMode && currentEventId) {
                await supabaseEventService.updateEvent(currentEventId, data);
                eventId = currentEventId;
            }
            // If no current event (and not edit mode), create one
            else if (!eventId) {
                const newEvent = await supabaseEventService.createEvent(data);
                eventId = newEvent.id;
                setCurrentEventId(eventId);
            }

            // Publish the event
            const publishedEvent = await supabaseEventService.publishEvent(eventId);

            console.log('Event published:', publishedEvent);

            // Show success message
            const eventUrl = `${window.location.origin}/event/${publishedEvent.id}`;

            // Copy link to clipboard
            navigator.clipboard.writeText(eventUrl);

            // Show success message and navigate
            setSaveMessage(isEditMode ? '✅ Event updated successfully!' : '✅ Event published! Link copied to clipboard.');

            // Navigate to My Events after 1.5 seconds
            setTimeout(() => {
                navigate('/my-events');
            }, 1500);
        } catch (error) {
            console.error('Failed to publish event:', error);
            setSaveMessage('❌ Failed to publish event. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBackgroundSelect = (background: string) => {
        let bgValue;
        if (background.startsWith('blob:')) {
            bgValue = `url(${background})`;
            setAppBackground(bgValue);
            document.body.style.background = bgValue;
            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundAttachment = 'fixed';
        } else {
            setAppBackground(background);
            document.body.style.background = background;
            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
            document.body.style.backgroundRepeat = 'no-repeat';
            document.body.style.backgroundAttachment = 'fixed';
        }
    };

    const handleImageChange = (file: File) => {
        const imageUrl = URL.createObjectURL(file);
        setFormData(prev => ({
            ...prev,
            coverImage: imageUrl,
            gallery: prev.gallery ? [...prev.gallery, imageUrl] : [imageUrl]
        }));
    };

    const copyDraftLink = () => {
        if (draftLink) {
            navigator.clipboard.writeText(draftLink);
            setSaveMessage('✓ Link copied to clipboard!');
            setTimeout(() => setSaveMessage(null), 2000);
        }
    };

    return (
        <div className={styles.container} style={{ background: appBackground }}>
            <header className={styles.header}>
                <div className={styles.logo}>let's hang</div>
                <nav className={styles.nav}>
                    <Link to="/" className={styles.navLink}>Home</Link>
                    <Link to="/my-events" className={styles.navLink}>My Events</Link>
                </nav>
                <button className={styles.signInBtn}>Sign in</button>
            </header>

            <main className={styles.mainContent}>
                <div className={styles.leftPanel}>
                    <PreviewCard
                        imageUrl={formData.coverImage}
                        title={formData.name || "YOU'RE INVITED"}
                        onImageChange={handleImageChange}
                    />

                    <div className={styles.backgroundControl}>
                        <Button
                            variant="secondary"
                            fullWidth
                            icon={<FiImage />}
                            className={styles.changeBgBtn}
                            onClick={() => setIsPickerOpen(!isPickerOpen)}
                        >
                            Change background
                        </Button>
                        <BackgroundPicker
                            isOpen={isPickerOpen}
                            onClose={() => setIsPickerOpen(false)}
                            onSelect={handleBackgroundSelect}
                        />
                    </div>
                </div>

                <div className={styles.rightPanel}>
                    <EventForm
                        onSubmit={handleCreateEvent}
                        formData={formData}
                        onChange={(field, value) => setFormData(prev => ({ ...prev, [field]: value }))}
                    />
                    <CustomizationPanel />

                    {/* Save Status Message */}
                    {saveMessage && (
                        <div className={styles.saveMessage}>
                            {saveMessage}
                        </div>
                    )}

                    {/* Draft Link Display */}
                    {draftLink && (
                        <div className={styles.draftLinkContainer}>
                            <p className={styles.draftLinkLabel}>Draft Link:</p>
                            <div className={styles.draftLinkBox}>
                                <input
                                    type="text"
                                    value={draftLink}
                                    readOnly
                                    className={styles.draftLinkInput}
                                />
                                <button
                                    onClick={copyDraftLink}
                                    className={styles.copyBtn}
                                >
                                    Copy
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className={styles.actionButtons}>
                        <Button
                            variant="secondary"
                            icon={<FiSave />}
                            onClick={handleSaveDraft}
                            disabled={!canSaveDraft() || isSavingDraft}
                            className={styles.saveDraftBtn}
                        >
                            {isSavingDraft ? '💾 Saving...' : '💾 Save Draft'}
                        </Button>
                        <Button
                            variant="primary"
                            className={styles.goLiveBtn}
                            type="submit"
                            form="create-event-form"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? '🚀 Publishing...' : (isEditMode ? '✅ Update Event' : '🚀 Go live')}
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
};
