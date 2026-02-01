'use server';

import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';

export async function updateBatch(batchId: string, formData: FormData) {
    const name = formData.get('name') as string;
    const year = formData.get('year') as string;
    const description = formData.get('description') as string;
    // We do NOT update the ID to avoid breaking links/folders. ID is immutable unless we do a complex migration.

    if (!name || !year) {
        return { error: "Name and Year are required" };
    }

    try {
        await dbConnect();

        const batch = await BatchModel.findOne({ id: batchId });

        if (!batch) {
            return { error: "Batch not found" };
        }

        batch.name = name;
        batch.year = year;
        batch.description = description || '';

        await batch.save();

        revalidatePath('/batches');
        revalidatePath(`/admin/dashboard/batches`);
        return { success: true };
    } catch (error) {
        console.error("Update Batch Error:", error);
        return { error: "Failed to update batch" };
    }
}
