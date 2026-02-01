import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTopicById } from "@/lib/data";
import { ResourceList } from "@/components/features/ResourceList";

interface PageProps {
    params: Promise<{
        batchId: string;
        topicId: string;
    }>;
}

import { UploadForm } from "@/components/features/UploadForm";

export default async function TopicResourcesPage({ params }: PageProps) {
    const { batchId, topicId } = await params;
    console.log(`[DEBUG] TopicPage Params - BatchId: ${batchId}, TopicId: ${topicId}`);

    const topic = await getTopicById(batchId, topicId);
    console.log(`[DEBUG] Topic Found: ${topic ? topic.title : 'NULL'}`);

    if (!topic) {
        console.log(`[DEBUG] Topic not found, triggering 404`);
        notFound();
    }

    return (
        <main className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="mb-6">
                    <Link
                        href={`/batches/${batchId}`}
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Back to Topics
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 mb-8 shadow-sm">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {topic.title}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {topic.description}
                    </p>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                            Study Materials
                            <span className="text-xs font-normal text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                                {topic.resources.length}
                            </span>
                        </h2>
                        {/* <UploadForm batchId={batchId} topicId={topicId} /> - Uploads disabled for students */}
                    </div>

                    <ResourceList resources={topic.resources} />
                </div>
            </div>
        </main>
    );
}
