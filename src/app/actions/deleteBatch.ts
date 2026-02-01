'use server';

import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary (re-use config or ensure it's set)
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function deleteBatch(batchId: string, password: string) {
    if (!password) {
        return { error: "Password is required" };
    }

    if (password !== process.env.ADMIN_PASSWORD) {
        return { error: "Incorrect admin password" };
    }

    try {
        await dbConnect();

        const batch = await BatchModel.findOne({ id: batchId });
        if (!batch) {
            return { error: "Batch not found" };
        }

        // Ideally, we should also delete files from Cloudinary associated with this batch
        // This is a basic implementation that deletes the database record.
        // For Cloudinary, we'd need to track public_ids or delete by folder.
        // Deleting by folder (if folder structure matches)
        try {
            await cloudinary.api.delete_resources_by_prefix(`physics-app/${batchId}/`);
            await cloudinary.api.delete_folder(`physics-app/${batchId}/`).catch(() => { }); // might fail if not empty or not found, ignored
        } catch (cloudError) {
            console.error("Cloudinary cleanup error (ignored):", cloudError);
        }

        await BatchModel.deleteOne({ id: batchId });

        revalidatePath('/batches');
        return { success: true };
    } catch (error) {
        console.error("Delete batch error:", error);
        return { error: "Failed to delete batch" };
    }
}
