import { getBatches } from "@/lib/data";
import { BatchCard } from "@/components/features/BatchCard";
import { AddBatchButton } from "@/components/features/AddBatchButton";

export default async function BatchesPage() {
    const batches = await getBatches();

    return (
        <main className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-950 py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                        Select Your Batch
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Choose your academic session to access curated notes, question banks, and learning materials.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {batches.map((batch) => (
                        <BatchCard key={batch.id} batch={batch} />
                    ))}
                </div>
            </div>
        </main>
    );
}
