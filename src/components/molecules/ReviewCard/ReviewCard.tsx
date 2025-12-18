import React from 'react';
import type { ReviewCardProps } from './ReviewCardProps';
import { Avatar } from '../../atoms/Avatar';
import { Rating } from '../../atoms/Rating';

export const ReviewCard = ({
                               authorName,
                               authorAvatar,
                               rating = 0,
                               text,
                               date,
                               className = '',
                               ...rest
                           }: ReviewCardProps) => {
    // Format date if provided
    const formattedDate = typeof date === 'string' ? date : date ? new Date(date as Date).toLocaleDateString() : undefined;

    return (
        <article
            className={`flex gap-3 p-3 rounded-lg bg-base-100 shadow-sm ${className}`}
            {...rest}
        >
            <div className="flex-shrink-0">
                <Avatar src={authorAvatar} alt={authorName} size="sm" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-sm">{authorName}</p>
                        {formattedDate && <p className="text-xs text-muted">{formattedDate}</p>}
                    </div>
                    <div className="ml-4">
                        <Rating name={`review-${authorName}`} totalStars={5} size="sm" mask="star-2" color="bg-yellow-400" value={rating} readOnly />
                    </div>
                </div>
                <div className="mt-2 text-sm text-base-content">
                    {text}
                </div>
            </div>
        </article>
    );
};

export default ReviewCard;

