"use client";

import { useState } from "react";
import { FileText, Download, AlertCircle, FileQuestion, ImageIcon, Trash2 } from "lucide-react";
import { Resource } from "@/types";
import { cn } from "@/lib/utils";
import { ConfirmDialog } from "./ConfirmDialog";
import { deleteResources } from "@/app/actions/deleteResources";
import { useRouter } from "next/navigation";

interface ResourceListProps {
    resources: Resource[];
    batchId?: string; // Optional because logic depends on if we can find parent. 
    // Ideally parent info should be passed if we want delete to work.
    // IMPORTANT: In existing code, ResourceList is used in dashboard/resources/page.tsx
    // We need to pass batchId and topicId to make it deletable.
    topicId?: string;
    topicName?: string;
}

export function ResourceList({ resources, batchId, topicId, topicName }: ResourceListProps) {
    const [selectedResourceIds, setSelectedResourceIds] = useState<string[]>([]);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [password, setPassword] = useState("");
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);

    const router = useRouter();

    const canDelete = !!batchId && !!topicId;

    const handleSelect = (resourceId: string, checked: boolean) => {
        if (checked) {
            setSelectedResourceIds(prev => [...prev, resourceId]);
        } else {
            setSelectedResourceIds(prev => prev.filter(id => id !== resourceId));
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedResourceIds(resources.map(r => r.id || r._id?.toString() || ""));
        } else {
            setSelectedResourceIds([]);
        }
    };

    const confirmDelete = (resourceId?: string) => {
        setItemToDelete(resourceId || null);
        setIsDeleteDialogOpen(true);
        setPassword("");
    };

    const handleDelete = async () => {
        if (!batchId || !topicId) return;

        setIsDeleting(true);

        const idsToDelete = itemToDelete ? [itemToDelete] : selectedResourceIds;

        if (idsToDelete.length === 0) {
            setIsDeleting(false);
            setIsDeleteDialogOpen(false);
            return;
        }

        const result = await deleteResources(batchId, topicId, idsToDelete, password);

        setIsDeleting(false);

        if (result.success) {
            setIsDeleteDialogOpen(false);
            setSelectedResourceIds([]);
            setItemToDelete(null);
            router.refresh();
        } else {
            alert(result.error);
        }
    };

    if (resources.length === 0) {
        return (
            <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-xl border border-dashed border-gray-300">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                    <FileText className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No resources yet</h3>
                <p className="mt-1 text-sm text-gray-500">Check back later for notes and question banks.</p>
            </div>
        );
    }

    const count = itemToDelete ? 1 : selectedResourceIds.length;
    const isAllSelected = resources.length > 0 && selectedResourceIds.length === resources.length;

    return (
        <div className="space-y-4">
            {canDelete && (
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={isAllSelected}
                            onChange={(e) => handleSelectAll(e.target.checked)}
                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                            id={`select-all-res-${topicId}`}
                        />
                        <label htmlFor={`select-all-res-${topicId}`} className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer select-none">
                            Select All
                        </label>
                    </div>

                    {selectedResourceIds.length > 0 && (
                        <button
                            onClick={() => confirmDelete()}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete Selected ({selectedResourceIds.length})
                        </button>
                    )}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-1">
                {resources.map((resource, index) => {
                    const resId = resource.id || resource._id?.toString() || "";
                    const isSelected = selectedResourceIds.includes(resId);

                    return (
                        <div
                            key={resId}
                            className={cn(
                                "group flex items-center justify-between p-4 bg-white dark:bg-gray-900 border rounded-lg transition-all",
                                isSelected
                                    ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10"
                                    : "border-gray-200 dark:border-gray-800 hover:border-blue-400 hover:shadow-sm"
                            )}
                        >
                            <div className="flex items-start gap-4">
                                {canDelete && (
                                    <div className="flex items-center justify-center mt-1">
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={(e) => handleSelect(resId, e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                        />
                                    </div>
                                )}

                                <div className="flex items-center justify-center font-mono text-sm text-gray-400 w-6 h-10">
                                    {index + 1}.
                                </div>
                                <div className={cn(
                                    "p-2 rounded-lg",
                                    resource.type === 'question_bank'
                                        ? "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400"
                                        : resource.type === 'image'
                                            ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                                            : "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                )}>
                                    {resource.type === 'question_bank' ? <FileQuestion className="w-6 h-6" /> :
                                        resource.type === 'image' ? <ImageIcon className="w-6 h-6" /> :
                                            <FileText className="w-6 h-6" />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                                            {resource.title}
                                        </h4>
                                        {resource.isImportant && (
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                                Important
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Uploaded on {new Date(resource.createdAt).toLocaleDateString()} • {
                                            resource.type === 'image' ? 'Image' :
                                                resource.type === 'question_bank' ? 'Question Bank' :
                                                    'PDF Note'
                                        }
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <a
                                    href={resource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download={resource.title}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 dark:bg-gray-800 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    <span className="hidden sm:inline">Download</span>
                                </a>

                                {canDelete && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            confirmDelete(resId);
                                        }}
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                        title="Delete Resource"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <ConfirmDialog
                isOpen={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title={itemToDelete ? "Delete Resource" : "Delete Selected Resources"}
                description={
                    <div>
                        <p className="mb-2">Are you sure you want to delete {count} resource{count !== 1 ? 's' : ''} from <span className="font-semibold">{topicName}</span>?</p>
                        <p className="text-red-600 text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded border border-red-100 dark:border-red-900/30">
                            Warning: This will permanently delete the selected files.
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
