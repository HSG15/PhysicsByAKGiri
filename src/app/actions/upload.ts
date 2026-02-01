'use server';

import { v2 as cloudinary } from 'cloudinary';
import dbConnect from '@/lib/db';
import BatchModel from '@/models/Batch';
import { revalidatePath } from 'next/cache';

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadResource(formData: FormData) {
    const title = formData.get('title') as string;
    const type = formData.get('type') as 'note' | 'question_bank' | 'image';
    const batchId = formData.get('batchId') as string;
    const topicId = formData.get('topicId') as string;
    const file = formData.get('file') as File;

    if (!title || !type || !batchId || !topicId || !file) {
        return { error: "Missing required fields" };
    }

    try {
        await dbConnect();

        // Validate Batch and Topic exist first
        const batch = await BatchModel.findOne({ id: batchId });
        if (!batch) {
            return { error: "Batch not found" };
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const topic = batch.topics.find((t: any) => t.id === topicId);
        if (!topic) {
            return { error: "Topic not found" };
        }

        // Convert file to Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload to Cloudinary using a Promise wrapper around upload_stream
        const uploadResult = await new Promise<{ secure_url: string; public_id: string }>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: `physics-app/${batchId}/${topicId}`,
                    resource_type: "auto", // Automatically detect image vs pdf (raw/auto)
                    use_filename: true,
                    unique_filename: true,
                },
                (error, result) => {
                    if (error) reject(error);
                    else if (result) resolve(result);
                    else reject(new Error("Unknown upload error"));
                }
            );
            uploadStream.end(buffer);
        });

        console.log("Cloudinary Upload Result:", uploadResult);

        // Save to DB
        topic.resources.push({
            title,
            type,
            url: uploadResult.secure_url,
            isImportant: false,
            createdAt: new Date(),
        });

        await batch.save();

        revalidatePath(`/batches/${batchId}/${topicId}`);
        return { success: true };
    } catch (error: any) {
        console.error("Upload error:", error);

        let errorMessage = "Failed to upload resource";

        // Handle Cloudinary specific errors if possible
        if (error.message) {
            errorMessage += `: ${error.message}`;
        }

        return { error: errorMessage };
    }
}
