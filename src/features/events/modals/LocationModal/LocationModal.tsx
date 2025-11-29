import { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { Input } from '../../../../components/ui';
import { FiMapPin } from 'react-icons/fi';
import styles from './LocationModal.module.css';

interface LocationModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentLocation?: string;
    onSave: (location: string) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
    isOpen,
    onClose,
    currentLocation,
    onSave,
}) => {
    const [location, setLocation] = useState(currentLocation || '');

    const handleSave = () => {
        if (location) {
            onSave(location);
            onClose();
        }
    };

    const footer = (
        <>
            <Button variant="ghost" onClick={onClose}>
                Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
                Save
            </Button>
        </>
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add Location" footer={footer}>
            <div className={styles.content}>
                <p className={styles.description}>Where will your event take place?</p>
                <Input
                    label="Location"
                    placeholder="Enter venue name or address"
                    icon={<FiMapPin />}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
                <p className={styles.hint}>You can add a specific address, venue name, or general area</p>
            </div>
        </Modal>
    );
};
