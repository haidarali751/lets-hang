import { useRef } from 'react';
import { FiUpload } from 'react-icons/fi';
import styles from './BackgroundPicker.module.css';

interface BackgroundPickerProps {
    onSelect: (background: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

export const BackgroundPicker: React.FC<BackgroundPickerProps> = ({ onSelect, isOpen, onClose }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isOpen) return null;

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            onSelect(imageUrl);
            onClose();
        }
    };

    return (
        <div className={styles.popover}>
            {/* <div className={styles.overlay} onClick={onClose} /> */}
            <div className={styles.content}>
                <h3 className={styles.title}>Choose App Background</h3>
                <label className={styles.uploadArea}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className={styles.fileInput}
                    />
                    <FiUpload size={32} />
                    <span className={styles.uploadText}>Click to upload background image</span>
                    <span className={styles.uploadHint}>JPG, PNG, or GIF</span>
                </label>
            </div>
        </div>
    );
};
