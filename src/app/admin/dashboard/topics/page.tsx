import { getBatches } from "@/lib/data";
import { TopicList } from "./TopicList";

export default async function AdminTopicsPage() {
    const batches = await getBatches();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Manage Topics</h1>

            {batches.length === 0 || batches.every(b => b.topics.length === 0) ? (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500">No topics found. Create a batch and add topics first.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {batches.map(batch => (
                        batch.topics.length > 0 && (
                            <div key={batch.id}>
                                <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 border-b pb-2">
                                    {batch.name}
                                </h2>
                                <TopicList
                                    batchId={batch.id}
                                    batchName={batch.name}
                                    topics={batch.topics}
                                />
                            </div>
                        )
                    ))}
                </div>
            )}
        </div>
    );
}
