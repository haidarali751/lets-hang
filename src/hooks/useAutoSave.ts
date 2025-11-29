import { useState, useEffect, useRef } from 'react';
import { supabaseEventService } from '../services/supabase/supabaseEvents.service';
import { CreateEventDTO } from '../features/events/types';

interface UseAutoSaveOptions {
    phone: string;
    formData: Partial<CreateEventDTO>;
    enabled: boolean;
    debounceMs?: number;
}

interface UseAutoSaveReturn {
    isSaving: boolean;
    lastSaved: Date | null;
    error: string | null;
    saveNow: () => Promise<void>;
}

export const useAutoSave = ({
    phone,
    formData,
    enabled,
    debounceMs = 2000,
}: UseAutoSaveOptions): UseAutoSaveReturn => {
    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);
    const [error, setError] = useState<string | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const previousDataRef = useRef<string>('');

    const saveDraft = async () => {
        if (!phone || !enabled) return;

        try {
            setIsSaving(true);
            setError(null);

            await supabaseEventService.saveDraft(phone, formData);

            setLastSaved(new Date());
            setIsSaving(false);
        } catch (err) {
            console.error('Auto-save error:', err);
            setError('Failed to save draft');
            setIsSaving(false);
        }
    };

    useEffect(() => {
        if (!enabled || !phone) return;

        // Convert formData to string to compare
        const currentData = JSON.stringify(formData);

        // Only save if data has changed
        if (currentData === previousDataRef.current) return;

        previousDataRef.current = currentData;

        // Clear existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Set new timeout for debounced save
        timeoutRef.current = setTimeout(() => {
            saveDraft();
        }, debounceMs);

        // Cleanup
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [formData, phone, enabled, debounceMs]);

    const saveNow = async () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        await saveDraft();
    };

    return {
        isSaving,
        lastSaved,
        error,
        saveNow,
    };
};
