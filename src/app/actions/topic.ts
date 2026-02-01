'use server';

import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';

export async function createTopic(formData: FormData) {
    const batchId = formData.get('batchId') as string;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    if (!batchId || !title) {
        return { error: "Batch ID and Title are required" };
    }

    try {
        await dbConnect();

        const batch = await BatchModel.findOne({ id: batchId });
        if (!batch) {
            return { error: "Batch not found" };
        }

        const topicId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        // Check for duplicate
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (batch.topics.some((t: any) => t.id === topicId)) {
            return { error: "Topic with this name already exists" };
        }

        batch.topics.push({
            id: topicId,
            title,
            description: description || '',
            resources: []
        });

        await batch.save();

        revalidatePath(`/batches/${batchId}`);
        return { success: true };
    } catch (error) {
        console.error("Create Topic Error:", error);
        return { error: "Failed to create topic" };
    }
}
