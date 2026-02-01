"use client";

import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { uploadResource } from "@/app/actions/upload";
import { useRouter } from "next/navigation";

interface UploadFormProps {
    batchId: string;
    topicId: string;
}

export function UploadForm({ batchId, topicId }: UploadFormProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const router = useRouter();

    async function handleSubmit(formData: FormData) {
        setIsUploading(true);
        // Append IDs
        formData.append('batchId', batchId);
        formData.append('topicId', topicId);

        const result = await uploadResource(formData);

        setIsUploading(false);
        if (result.error) {
            alert(result.error);
        } else {
            setShowForm(false);
            router.refresh(); // Refresh to show new list
        }
    }

    if (!showForm) {
        return (
            <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
            >
                <Upload className="w-4 h-4" />
                Upload Note
            </button>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-800 mb-6">
            <h3 className="text-lg font-semibold mb-4">Upload Resource</h3>
            <form action={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                        name="title"
                        type="text"
                        required
                        placeholder="e.g. Chapter 1 Notes"
                        className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Type</label>
                    <select
                        name="type"
                        className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
                    >
                        <option value="note">PDF Note</option>
                        <option value="image">Image</option>
                        <option value="question_bank">Question Bank</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">File</label>
                    <input
                        name="file"
                        type="file"
                        required
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.svg,.webp"
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/20 dark:file:text-blue-400"
                    />
                </div>

                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isUploading}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
                    >
                        {isUploading && <Loader2 className="w-4 h-4 animate-spin" />}
                        {isUploading ? 'Uploading...' : 'Upload'}
                    </button>
                </div>
            </form>
        </div>
    );
}
