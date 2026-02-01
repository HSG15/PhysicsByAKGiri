import { AdminSidebar } from "@/components/layout/AdminSidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
            <AdminSidebar />
            <main className="flex-1 md:ml-64 p-8">
                {children}
            </main>
        </div>
    );
}
