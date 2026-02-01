import { Batch, Topic } from "@/types";
import dbConnect from "@/lib/db";
import BatchModel, { IBatch } from "@/models/Batch";

// Helper to transform Mongoose doc to Application Type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformBatch(doc: any): Batch {
    return {
        id: doc.id,
        name: doc.name,
        description: doc.description,
        year: doc.year,
        topics: doc.topics.map((t: any) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            resources: t.resources.map((r: any) => ({
                id: r._id?.toString() || r.id, // Handle ObjectId or string
                title: r.title,
                type: r.type,
                url: r.url,
                isImportant: r.isImportant,
                createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
            })),
        })),
    };
}

export async function getBatches(): Promise<Batch[]> {
    await dbConnect();
    const batches = await BatchModel.find({}).lean();
    return batches.map(transformBatch);
}

export async function getBatchById(id: string): Promise<Batch | undefined> {
    await dbConnect();
    // Try finding by id (slug) first, maybe fallback to name if needed, but ID is preferred
    const batch = await BatchModel.findOne({ id }).lean();
    if (!batch) return undefined;
    return transformBatch(batch);
}

export async function getTopicById(batchId: string, topicId: string): Promise<Topic | undefined> {
    await dbConnect();
    const batch = await BatchModel.findOne({ id: batchId }).lean();
    if (!batch) return undefined;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topic = batch.topics.find((t: any) => t.id === topicId);
    if (!topic) return undefined;

    return {
        id: topic.id,
        title: topic.title,
        description: topic.description,
        resources: topic.resources.map((r: any) => ({
            id: r._id?.toString() || r.id,
            title: r.title,
            type: r.type,
            url: r.url,
            isImportant: r.isImportant,
            createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
        })),
    };
}

