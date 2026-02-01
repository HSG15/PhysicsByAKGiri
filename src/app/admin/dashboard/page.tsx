import Link from "next/link";
import dbConnect from "@/lib/db";
import BatchModel from "@/models/Batch";

export default async function DashboardPage() {
    await dbConnect();
    const batches = await BatchModel.find({}).lean();

    const totalBatches = batches.length;
    const totalTopics = batches.reduce((acc, batch) => acc + (batch.topics?.length || 0), 0);
    const totalResources = batches.reduce((acc, batch) => {
        return acc + (batch.topics?.reduce((tAcc, topic) => tAcc + (topic.resources?.length || 0), 0) || 0);
    }, 0);

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Dashboard Overview
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Stat Card 1 */}
                <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Total Batches</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalBatches}</p>
                </div>

                {/* Stat Card 2 */}
                <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Total Topics</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalTopics}</p>
                </div>

                {/* Stat Card 3 */}
                <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Resources Uploaded</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalResources}</p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Quick Actions
                </h2>
                <div className="flex gap-4">
                    <Link href="/admin/dashboard/batches/new" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">Add New Batch</Link>
                    <Link href="/admin/dashboard/resources/new" className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">Upload Resource</Link>
                </div>
            </div>
        </div>
    );
}
