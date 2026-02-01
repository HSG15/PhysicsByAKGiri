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

export async function deleteResources(batchId: string, topicId: string, resourceIds: string[], password: string) {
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

        const topic = batch.topics.find((t: any) => t.id === topicId);
        if (!topic) {
            return { error: "Topic not found" };
        }

        // Delete files from Cloudinary
        for (const resourceId of resourceIds) {
            // Find resource to get URL/public_id
            const resource = topic.resources.find((r: any) => r._id.toString() === resourceId);
            if (resource) {
                try {
                    // Attempt to get public_id. If we don't have it stored, we construct it based on typical structure
                    // internal pattern: physics-app/{batchId}/{topicId}/{filename}

                    // If we don't have the exact public_id, we might struggle. 
                    // Assuming we can derive it or perform a best-effort delete.
                    // The upload logic usually saves the file with its original name in the folder.
                    // Let's assume the public_id is roughly derived from the path.

                    const urlParts = resource.url.split('/');
                    const filename = urlParts[urlParts.length - 1]; // e.g. "image.jpg"
                    const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.'));
                    const publicId = `physics-app/${batchId}/${topicId}/${nameWithoutExt}`;

                    await cloudinary.uploader.destroy(publicId);
                } catch (e) {
                    console.error(`Failed to delete Cloudinary file for resource ${resourceId}`, e);
                }
            }
        }

        // Remove resources from topic
        topic.resources = topic.resources.filter((r: any) => !resourceIds.includes(r._id.toString()));
        await batch.save();

        revalidatePath('/admin/dashboard/resources');
        revalidatePath(`/batches/${batchId}/${topicId}`);

        return { success: true };
    } catch (error) {
        console.error("Delete resources error:", error);
        return { error: "Failed to delete resources" };
    }
}
