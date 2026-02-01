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

export default async function BatchDetailsPage({ params }: PageProps) {
    const { batchId } = await params;
    const batch = await getBatchById(batchId);

    if (!batch) {
        // If DB is empty, user might land here if they have a link. 
        // Or if they just created a batch, it should be found.
        notFound();
    }

    return (
        <main className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <Link
                    href="/batches"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Batches
                </Link>

                <header className="mb-8">
                    <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">
                        {batch.year} Session
                    </span>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {batch.name}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {batch.description}
                    </p>
                </header>

                <div className="space-y-4">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider ml-1 mb-2">
                        Topics / Chapters
                    </h2>
                    {batch.topics.length > 0 ? (
                        <div className="space-y-4">
                            {batch.topics.map((topic) => (
                                <TopicCard key={topic.id} batchId={batch.id} topic={topic} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500">No topics added to this batch yet.</p>
                        </div>
                    )}

                </div>
            </div>
        </main>
    );
}
