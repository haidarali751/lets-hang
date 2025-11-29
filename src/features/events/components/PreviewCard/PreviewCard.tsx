import React, { useRef } from 'react';
import { FiEdit2 } from 'react-icons/fi';
import styles from './PreviewCard.module.css';

interface PreviewCardProps {
    imageUrl?: string;
    title?: string;
    onImageChange?: (file: File) => void;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({
    imageUrl,
    title = "YOU'RE INVITED",
    onImageChange,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleEditClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && onImageChange) {
            onImageChange(file);
        }
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {imageUrl ? (
                    <img src={imageUrl} alt="Event" className={styles.image} />
                ) : (
                    <>
                        <div className={styles.placeholder} />
                        <div className={styles.overlay}>
                            <h1 className={styles.title}>{title}</h1>
                        </div>
                    </>
                )}

                <button className={styles.editBtn} onClick={handleEditClick} aria-label="Change image">
                    <FiEdit2 />
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/*"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};
