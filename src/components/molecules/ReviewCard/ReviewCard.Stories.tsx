import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReviewCard } from './ReviewCard';

const meta = {
    title: 'Molecules/ReviewCard',
    component: ReviewCard,
} satisfies Meta<typeof ReviewCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        authorName: 'Disha Patel',
        authorAvatar: 'https://placehold.co/64x64?text=DP',
        rating: 4,
        date: '2024-11-10',
        text: "We had an amazing guide — very friendly and knowledgeable. Highly recommended!",
    },
};

export const ShortText: Story = {
    args: {
        authorName: 'Ravi Kumar',
        rating: 5,
        text: 'Excellent experience!',
    },
};

