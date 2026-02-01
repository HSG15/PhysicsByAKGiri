import Link from "next/link";
import { Book, ChevronRight, FileText, Trash2 } from "lucide-react";
import { Topic } from "@/types";

interface TopicCardProps {
    batchId: string;
    topic: Topic;
    selectable?: boolean;
    selected?: boolean;
    onSelect?: (checked: boolean) => void;
    onDelete?: () => void;
    href?: string;
}

export function TopicCard({ batchId, topic, selectable = false, selected = false, onSelect, onDelete, href }: TopicCardProps) {
    const linkHref = href || `/batches/${batchId}/${topic.id}`;

    return (
        <div className={`group relative flex gap-4 p-5 bg-white dark:bg-gray-900 border rounded-lg transition-all ${selected ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'border-gray-200 dark:border-gray-800 hover:border-blue-400 hover:shadow-sm'}`}>
            {selectable && (
                <div className="flex items-center justify-center mr-2">
                    <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => onSelect?.(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                </div>
            )}

            <Link href={linkHref} className="flex-1 flex gap-4">
                <div className="flex-shrink-0 mt-1">
                    <div className="p-2 rounded-md bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                        <Book className="w-6 h-6" />
                    </div>
                </div>

                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {topic.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 mb-3">
                        {topic.description || "No description available."}
                    </p>

                    <div className="flex items-center text-xs font-medium text-gray-500">
                        <FileText className="w-3.5 h-3.5 mr-1" />
                        {topic.resources.length} resource{topic.resources.length !== 1 ? 's' : ''} available
                    </div>
                </div>

                <div className="flex flex-col justify-center text-gray-400 group-hover:text-blue-500 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                </div>
            </Link>

            {onDelete && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                    }}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Delete Topic"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
