"use client";

import { useState } from "react";
import { Topic } from "@/types";
import { TopicCard } from "@/components/features/TopicCard";
import { Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/features/ConfirmDialog";
import { deleteTopics } from "@/app/actions/deleteTopics";
import { useRouter } from "next/navigation";

interface TopicListProps {
    batchId: string;
    batchName: string;
    topics: Topic[];
}

export function TopicList({ batchId, batchName, topics }: TopicListProps) {
    const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [password, setPassword] = useState("");
    const [itemToDelete, setItemToDelete] = useState<string | null>(null); // If null, deleting selected

    const router = useRouter();

    const handleSelect = (topicId: string, checked: boolean) => {
        if (checked) {
            setSelectedTopicIds(prev => [...prev, topicId]);
        } else {
            setSelectedTopicIds(prev => prev.filter(id => id !== topicId));
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedTopicIds(topics.map(t => t.id));
        } else {
            setSelectedTopicIds([]);
        }
    };

    const confirmDelete = (topicId?: string) => {
        setItemToDelete(topicId || null);
        setIsDeleteDialogOpen(true);
        setPassword("");
    };

    const handleDelete = async () => {
        setIsDeleting(true);

        const idsToDelete = itemToDelete ? [itemToDelete] : selectedTopicIds;

        if (idsToDelete.length === 0) {
            setIsDeleting(false);
            setIsDeleteDialogOpen(false);
            return;
        }

        const result = await deleteTopics(batchId, idsToDelete, password);

        setIsDeleting(false);

        if (result.success) {
            setIsDeleteDialogOpen(false);
            setSelectedTopicIds([]);
            setItemToDelete(null);
            router.refresh();
        } else {
            alert(result.error);
        }
    };

    const count = itemToDelete ? 1 : selectedTopicIds.length;
    const isAllSelected = topics.length > 0 && selectedTopicIds.length === topics.length;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        id={`select-all-${batchId}`}
                    />
                    <label htmlFor={`select-all-${batchId}`} className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer select-none">
                        Select All
                    </label>
                </div>

                {selectedTopicIds.length > 0 && (
                    <button
                        onClick={() => confirmDelete()}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                        Delete Selected ({selectedTopicIds.length})
                    </button>
                )}
            </div>

            <div className="grid gap-4">
                {topics.map(topic => (
                    <TopicCard
                        key={topic.id}
                        batchId={batchId}
                        topic={topic}
                        selectable={true}
                        selected={selectedTopicIds.includes(topic.id)}
                        onSelect={(checked) => handleSelect(topic.id, checked)}
                        onDelete={() => confirmDelete(topic.id)}
                    />
                ))}
            </div>

            <ConfirmDialog
                isOpen={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title={itemToDelete ? "Delete Topic" : "Delete Selected Topics"}
                description={
                    <div>
                        <p className="mb-2">Are you sure you want to delete {count} topic{count !== 1 ? 's' : ''} from <span className="font-semibold">{batchName}</span>?</p>
                        <p className="text-red-600 text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/30">
                            Warning: This will permanently delete the selected topics and all {itemToDelete ? 'its' : 'their'} associated resources (files, images, question banks).
                        </p>
                    </div>
                }
                confirmText={isDeleting ? "Deleting..." : "Delete"}
                isProcessing={isDeleting}
                requirePassword={true}
                password={password}
                onPasswordChange={setPassword}
            />
        </div>
    );
}
