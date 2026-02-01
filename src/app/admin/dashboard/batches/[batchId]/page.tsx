import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBatchById } from "@/lib/data";
import { TopicCard } from "@/components/features/TopicCard";
import { AddTopicButton } from "@/components/features/AddTopicButton";

interface PageProps {
    params: Promise<{
        batchId: string;
    }>;
}

export default async function AdminBatchDetailsPage({ params }: PageProps) {
    const { batchId } = await params;
    const batch = await getBatchById(batchId);

    if (!batch) {
        notFound();
    }

    return (
        <main className="p-6">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/admin/dashboard/batches"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Batches
                </Link>

                <header className="mb-8 p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">
                                {batch.year} Session
                            </span>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                {batch.name}
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                {batch.description}
                            </p>
                        </div>
                    </div>
                </header>

                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                            Topics / Chapters
                        </h2>
                    </div>

                    {batch.topics.length > 0 ? (
                        <div className="space-y-4">
                            {batch.topics.map((topic) => (
                                <TopicCard
                                    key={topic.id}
                                    batchId={batch.id}
                                    topic={topic}
                                    href={`/admin/dashboard/batches/${batch.id}/${topic.id}`}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500">No topics added to this batch yet.</p>
                        </div>
                    )}

                    <AddTopicButton batchId={batch.id} />
                </div>
            </div>
        </main>
    );
}
