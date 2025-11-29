import React from 'react';
import { FiSettings, FiImage, FiLink, FiMic, FiGrid } from 'react-icons/fi';
import { Button } from '../../../../components/ui';
import styles from './CustomizationPanel.module.css';

export const CustomizationPanel: React.FC = () => {
    return (
        <div className={styles.panel}>
            <div className={styles.content}>
                <div className={styles.icons}>
                    <FiGrid className={styles.floatingIcon} style={{ top: '20%', left: '20%' }} />
                    <FiMic className={styles.floatingIcon} style={{ bottom: '30%', left: '15%' }} />
                    <FiLink className={styles.floatingIcon} style={{ top: '15%', right: '25%' }} />
                    <FiImage className={styles.floatingIcon} style={{ bottom: '40%', right: '10%' }} />
                </div>

                <div className={styles.centerContent}>
                    <h3 className={styles.title}>Customize your<br />event your way</h3>
                </div>
            </div>

            <Button fullWidth className={styles.customizeBtn}>
                <FiSettings /> Customize
            </Button>
        </div>
    );
};
