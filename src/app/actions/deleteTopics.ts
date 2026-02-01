'use server';

import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function deleteTopics(batchId: string, topicIds: string[], password: string) {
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

        // Delete resources from Cloudinary for each topic
        for (const topicId of topicIds) {
            const topic = batch.topics.find((t: any) => t.id === topicId);
            if (topic) {
                // Delete all resources in this topic
                for (const resource of topic.resources) {
                    try {
                        // Extract public_id from secure_url if not stored directly
                        // Or if we stored public_id, use it. Assuming we might need to rely on folder structure or just skip if we don't have public_id easily.
                        // Ideally, we should have public_id. If not, we can try to destroy by exact public id if we can parse it from URL.
                        // A safer bet for now if we don't have public_ids is to just rely on the folder deletion if they are organized by folder,
                        // OR if we know the public_id pattern.

                        // If we don't have public_id stored, let's try to parse it (assuming standard Cloudinary URL structure)
                        // This is best effort.
                        const urlParts = resource.url.split('/');
                        const filename = urlParts.pop();
                        const publicIdWithExt = filename?.split('.')[0];
                        // This is tricky without the full path.

                        // Better approach: If we organized by folder `physics-app/{batchId}/{topicId}/...`
                        // We can delete the folder.
                        await cloudinary.api.delete_resources_by_prefix(`physics-app/${batchId}/${topicId}/`);
                        await cloudinary.api.delete_folder(`physics-app/${batchId}/${topicId}/`).catch(() => { });
                    } catch (e) {
                        console.error(`Failed to cleanup Cloudinary for topic ${topicId}`, e);
                    }
                }
            }
        }

        // Remove topics from batch
        batch.topics = batch.topics.filter((t: any) => !topicIds.includes(t.id));
        await batch.save();

        revalidatePath('/admin/dashboard/topics');
        revalidatePath(`/batches/${batchId}`);

        return { success: true };
    } catch (error) {
        console.error("Delete topics error:", error);
        return { error: "Failed to delete topics" };
    }
}
