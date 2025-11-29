import React, { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { FiUpload, FiX } from 'react-icons/fi';
import styles from './PhotoGalleryModal.module.css';

interface PhotoGalleryModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentGallery: string[];
    onSave: (gallery: string[]) => void;
}

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({
    isOpen,
    onClose,
    currentGallery,
    onSave,
}) => {
    const [gallery, setGallery] = useState<string[]>(currentGallery);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
            setGallery([...gallery, ...newImages]);
        }
    };

    const handleRemove = (index: number) => {
        setGallery(gallery.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        onSave(gallery);
        onClose();
    };

    const footer = (
        <>
            <Button variant="ghost" onClick={onClose}>
                Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
                Save ({gallery.length} {gallery.length === 1 ? 'photo' : 'photos'})
            </Button>
        </>
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Photo Gallery" footer={footer}>
            <div className={styles.content}>
                <label className={styles.uploadArea}>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className={styles.fileInput}
                    />
                    <FiUpload size={32} />
                    <span className={styles.uploadText}>Click to upload photos</span>
                    <span className={styles.uploadHint}>or drag and drop</span>
                </label>

                {gallery.length > 0 && (
                    <div className={styles.gallery}>
                        {gallery.map((image, index) => (
                            <div key={index} className={styles.imageCard}>
                                <img src={image} alt={`Gallery ${index + 1}`} className={styles.image} />
                                <button
                                    className={styles.removeBtn}
                                    onClick={() => handleRemove(index)}
                                    aria-label="Remove image"
                                >
                                    <FiX />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Modal>
    );
};
