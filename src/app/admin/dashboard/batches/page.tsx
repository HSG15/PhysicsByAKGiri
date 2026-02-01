import { getBatches } from "@/lib/data";
import { BatchCard } from "@/components/features/BatchCard";
import { AddBatchButton } from "@/components/features/AddBatchButton";

export default async function AdminBatchesPage() {
    const batches = await getBatches();

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Batches</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {batches.map((batch) => (
                    <BatchCard key={batch.id} batch={batch} isAdmin={true} />
                ))}
            </div>
            <AddBatchButton />
        </div>
    );
}
