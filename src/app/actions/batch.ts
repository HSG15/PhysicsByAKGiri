'use server';

import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';

export async function createBatch(formData: FormData) {
    const name = formData.get('name') as string;
    const year = formData.get('year') as string;
    const description = formData.get('description') as string;

    if (!name || !year) {
        return { error: "Name and Year are required" };
    }

    try {
        await dbConnect();

        // Simple slug generation
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + year.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        await BatchModel.create({
            id,
            name,
            year,
            description: description || '',
            topics: []
        });

        revalidatePath('/batches');
        return { success: true };
    } catch (error) {
        console.error("Create Batch Error:", error);
        return { error: "Failed to create batch" };
    }
}
