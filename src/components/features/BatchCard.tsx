import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";
import { Batch } from "@/types";
import { DeleteBatchDialog } from "./DeleteBatchDialog";
import { EditBatchDialog } from "./EditBatchDialog";

interface BatchCardProps {
    batch: Batch;
    isAdmin?: boolean;
}

export function BatchCard({ batch, isAdmin = false }: BatchCardProps) {
    return (
        <div className="relative group">
            {isAdmin && (
                <>
                    <EditBatchDialog batch={batch} />
                    <DeleteBatchDialog batchId={batch.id} batchName={batch.name} />
                </>
            )}
            <Link
                href={isAdmin ? `/admin/dashboard/batches/${batch.id}` : `/batches/${batch.id}`}
                className="block p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-500/50"
            >
                <div className="flex items-start justify-between mb-4 mr-8">
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                        <GraduationCap className="w-8 h-8" />
                    </div>
                    <span className="inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/20 rounded-full border border-blue-100 dark:border-blue-800">
                        {batch.year}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {batch.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
                    {batch.description}
                </p>

                <div className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                    View Topics
                    <ArrowRight className="w-4 h-4 ml-1" />
                </div>
            </Link>
        </div>
    );
}
