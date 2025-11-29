import React, { useState } from 'react';
import { Modal } from '../../../../components/ui';
import { Button } from '../../../../components/ui';
import { Input } from '../../../../components/ui';
import { FiPlus, FiX, FiLink } from 'react-icons/fi';
import { EventLink } from '../../types';
import styles from './LinksModal.module.css';

interface LinksModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentLinks: EventLink[];
    onSave: (links: EventLink[]) => void;
}

export const LinksModal: React.FC<LinksModalProps> = ({
    isOpen,
    onClose,
    currentLinks,
    onSave,
}) => {
    const [links, setLinks] = useState<EventLink[]>(currentLinks.length > 0 ? currentLinks : [{ title: '', url: '' }]);

    const handleAddLink = () => {
        setLinks([...links, { title: '', url: '' }]);
    };

    const handleRemoveLink = (index: number) => {
        setLinks(links.filter((_, i) => i !== index));
    };

    const handleLinkChange = (index: number, field: 'title' | 'url', value: string) => {
        const newLinks = [...links];
        newLinks[index][field] = value;
        setLinks(newLinks);
    };

    const handleSave = () => {
        const validLinks = links.filter((link) => link.title && link.url);
        onSave(validLinks);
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
        <Modal isOpen={isOpen} onClose={onClose} title="Add Links" footer={footer}>
            <div className={styles.content}>
                <p className={styles.description}>Add relevant links for your event (website, registration, etc.)</p>

                <div className={styles.linksList}>
                    {links.map((link, index) => (
                        <div key={index} className={styles.linkItem}>
                            <div className={styles.linkInputs}>
                                <Input
                                    placeholder="Link title (e.g., Register Here)"
                                    value={link.title}
                                    onChange={(e) => handleLinkChange(index, 'title', e.target.value)}
                                />
                                <Input
                                    placeholder="https://example.com"
                                    icon={<FiLink />}
                                    value={link.url}
                                    onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                                />
                            </div>
                            {links.length > 1 && (
                                <button
                                    className={styles.removeBtn}
                                    onClick={() => handleRemoveLink(index)}
                                    aria-label="Remove link"
                                >
                                    <FiX />
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                <Button variant="secondary" icon={<FiPlus />} onClick={handleAddLink} fullWidth>
                    Add another link
                </Button>
            </div>
        </Modal>
    );
};
