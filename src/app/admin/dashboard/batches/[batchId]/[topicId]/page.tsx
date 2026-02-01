import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTopicById } from "@/lib/data";
import { ResourceList } from "@/components/features/ResourceList";
import { UploadForm } from "@/components/features/UploadForm";

interface PageProps {
    params: Promise<{
        batchId: string;
        topicId: string;
    }>;
}

export default async function AdminTopicResourcesPage({ params }: PageProps) {
    const { batchId, topicId } = await params;

    const topic = await getTopicById(batchId, topicId);

    if (!topic) {
        notFound();
    }

    return (
        <main className="p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <Link
                        href={`/admin/dashboard/batches/${batchId}`}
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
                        <UploadForm batchId={batchId} topicId={topicId} />
                    </div>

                    <ResourceList resources={topic.resources} batchId={batchId} topicId={topicId} topicName={topic.title} />
                </div>
            </div>
        </main>
    );
}
