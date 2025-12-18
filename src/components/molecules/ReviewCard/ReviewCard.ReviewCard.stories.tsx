import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewCard } from './ReviewCard';

const meta = {
    component: ReviewCard,
} satisfies Meta<typeof ReviewCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        authorName: "authorName",
        text: "text"
    }
};