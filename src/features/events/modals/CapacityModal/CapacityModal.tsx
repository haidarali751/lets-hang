import React, { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { Input } from '../../../../components/ui';
import styles from './CapacityModal.module.css';

interface CapacityModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentCapacity?: number;
    onSave: (capacity?: number) => void;
}

export const CapacityModal: React.FC<CapacityModalProps> = ({
    isOpen,
    onClose,
    currentCapacity,
    onSave,
}) => {
    const [capacity, setCapacity] = useState<string>(currentCapacity?.toString() || '');
    const [isUnlimited, setIsUnlimited] = useState(!currentCapacity);

    const handleSave = () => {
        if (isUnlimited) {
            onSave(undefined);
        } else {
            const value = parseInt(capacity);
            if (!isNaN(value) && value > 0) {
                onSave(value);
            }
        }
        onClose();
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
        <Modal isOpen={isOpen} onClose={onClose} title="Set Event Capacity" footer={footer}>
            <div className={styles.content}>
                <div className={styles.toggleContainer}>
                    <label className={styles.toggleLabel}>
                        <input
                            type="checkbox"
                            checked={isUnlimited}
                            onChange={(e) => setIsUnlimited(e.target.checked)}
                            className={styles.checkbox}
                        />
                        <span>Unlimited capacity</span>
                    </label>
                </div>

                {!isUnlimited && (
                    <div className={styles.inputContainer}>
                        <Input
                            label="Maximum attendees"
                            type="number"
                            placeholder="Enter maximum number of attendees"
                            value={capacity}
                            onChange={(e) => setCapacity(e.target.value)}
                        />
                        <p className={styles.hint}>Set the maximum number of people who can attend your event</p>
                    </div>
                )}
            </div>
        </Modal>
    );
};
