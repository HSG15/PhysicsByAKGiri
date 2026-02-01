import { getBatches } from "@/lib/data";
import { ResourceList } from "@/components/features/ResourceList";

export default async function AdminResourcesPage() {
    const batches = await getBatches();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">All Resources</h1>

            <div className="space-y-8">
                {batches.map(batch => (
                    <div key={batch.id}>
                        {batch.topics.map(topic => (
                            topic.resources.length > 0 && (
                                <div key={topic.id} className="mb-6">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                                        {batch.name} • {topic.title}
                                    </h3>
                                    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4">
                                        <ResourceList
                                            resources={topic.resources}
                                            batchId={batch.id}
                                            topicId={topic.id}
                                            topicName={topic.title}
                                        />
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                ))}
            </div>

            {batches.every(b => b.topics.every(t => t.resources.length === 0)) && (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500">No resources uploaded yet.</p>
                </div>
            )}
        </div>
    );
}
