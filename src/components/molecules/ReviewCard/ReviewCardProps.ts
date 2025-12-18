import type { HTMLAttributes } from 'react';

export interface ReviewCardProps extends HTMLAttributes<HTMLElement> {
    authorName: string;
    authorAvatar?: string;
    rating?: number; // 0-5
    text: string;
    date?: string | Date;
    className?: string;
}

