"use client";

import { useState } from "react";
import { Trash2, Loader2, AlertTriangle, X } from "lucide-react";
import { deleteBatch } from "@/app/actions/deleteBatch";
import { useRouter } from "next/navigation";

interface DeleteBatchDialogProps {
    batchId: string;
    batchName: string;
}

export function DeleteBatchDialog({ batchId, batchName }: DeleteBatchDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmChecked, setConfirmChecked] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleDelete() {
        if (!password) {
            setError("Password is required");
            return;
        }

        setIsDeleting(true);
        setError("");

        const result = await deleteBatch(batchId, password);

        if (result.error) {
            setError(result.error);
            setIsDeleting(false);
        } else {
            setIsOpen(false);
            // Optional: Show success toast
            router.refresh();
        }
    }

    if (!isOpen) {
        return (
            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsOpen(true);
                }}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors absolute top-4 right-4 z-10"
                title="Delete Batch"
            >
                <Trash2 className="w-4 h-4" />
            </button>
        );
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
            <div
                className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-gray-200 dark:border-gray-800"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3 text-red-600">
                            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                                <AlertTriangle className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Delete Batch</h3>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                            Are you sure you want to delete <span className="font-semibold text-gray-900 dark:text-white">"{batchName}"</span>?
                        </p>
                        <p className="text-xs text-red-500 bg-red-50 dark:bg-red-900/10 p-2 rounded border border-red-100 dark:border-red-900/20">
                            Warning: This action cannot be undone. All topics and uploaded resources within this batch will be permanently deleted.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                id="confirm-delete"
                                checked={confirmChecked}
                                onChange={(e) => setConfirmChecked(e.target.checked)}
                                className="mt-1 rounded border-gray-300 text-red-600 focus:ring-red-500"
                            />
                            <label htmlFor="confirm-delete" className="text-sm text-gray-600 dark:text-gray-300 cursor-pointer select-none">
                                I confirm that I want to delete this batch and understand the consequences.
                            </label>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Admin Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter admin password"
                                className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-red-500 outline-none"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-red-600 font-medium animate-pulse">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDelete}
                            disabled={!confirmChecked || !password || isDeleting}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all"
                        >
                            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                            {isDeleting ? 'Deleting...' : 'Delete Batch'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
