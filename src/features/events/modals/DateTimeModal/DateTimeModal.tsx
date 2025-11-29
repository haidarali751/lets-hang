import { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { Input } from '../../../../components/ui';
import { FiCalendar } from 'react-icons/fi';
import styles from './DateTimeModal.module.css';

interface DateTimeModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentDateTime?: string;
    onSave: (dateTime: string) => void;
}

export const DateTimeModal: React.FC<DateTimeModalProps> = ({
    isOpen,
    onClose,
    currentDateTime,
    onSave,
}) => {
    const [dateTime, setDateTime] = useState(currentDateTime || '');

    const handleSave = () => {
        if (dateTime) {
            onSave(dateTime);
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
        <Modal isOpen={isOpen} onClose={onClose} title="Select Date & Time" footer={footer}>
            <div className={styles.content}>
                <p className={styles.description}>Choose when your event will take place</p>
                <Input
                    label="Date and Time"
                    type="datetime-local"
                    icon={<FiCalendar />}
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                />
            </div>
        </Modal>
    );
};
