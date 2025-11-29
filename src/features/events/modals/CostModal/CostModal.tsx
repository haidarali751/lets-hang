import { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { Input } from '../../../../components/ui';
import { FiDollarSign } from 'react-icons/fi';
import styles from './CostModal.module.css';

interface CostModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentCost?: number;
    onSave: (cost?: number) => void;
}

export const CostModal: React.FC<CostModalProps> = ({
    isOpen,
    onClose,
    currentCost,
    onSave,
}) => {
    const [cost, setCost] = useState<string>(currentCost?.toString() || '');
    const [isFree, setIsFree] = useState(!currentCost);

    const handleSave = () => {
        if (isFree) {
            onSave(undefined);
        } else {
            const value = parseFloat(cost);
            if (!isNaN(value) && value >= 0) {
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
        <Modal isOpen={isOpen} onClose={onClose} title="Set Ticket Price" footer={footer}>
            <div className={styles.content}>
                <p className={styles.description}>How much does it cost to attend?</p>

                <div className={styles.toggleContainer}>
                    <label className={styles.toggleLabel}>
                        <input
                            type="checkbox"
                            checked={isFree}
                            onChange={(e) => setIsFree(e.target.checked)}
                            className={styles.checkbox}
                        />
                        <span>Free event</span>
                    </label>
                </div>

                {!isFree && (
                    <div className={styles.inputContainer}>
                        <Input
                            label="Cost per person"
                            type="number"
                            placeholder="0.00"
                            icon={<FiDollarSign />}
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                        />
                        <p className={styles.hint}>Enter the ticket price or cost per attendee</p>
                    </div>
                )}
            </div>
        </Modal>
    );
};
