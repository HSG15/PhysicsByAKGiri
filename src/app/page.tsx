import Link from "next/link";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4 md:p-24 bg-gray-50 dark:bg-black transition-colors">
      <div className="z-10 max-w-5xl w-full text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-4">
          Welcome to Physics Platform
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          The digital classroom for A.K. Giri Physics. Select your role to continue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {/* Student Card */}
        <Link
          href="/batches"
          className="group relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <GraduationCap className="w-24 h-24 text-blue-600" />
          </div>

          <div className="relative z-10">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
              <GraduationCap className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
              I am a Student
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Access study materials, question banks, and notes directly. No login required.
            </p>

            <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
              Enter Classroom <ArrowRight className="ml-2 w-4 h-4" />
            </div>
          </div>
        </Link>

        {/* Teacher Card */}
        <Link
          href="/admin/login"
          className="group relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-lg transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <BookOpen className="w-24 h-24 text-indigo-600" />
          </div>

          <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
              I am a Lecturer
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Login to manage batches, upload resources, and organize course content.
            </p>

            <div className="flex items-center text-indigo-600 font-medium group-hover:translate-x-1 transition-transform">
              Lecturer Login <ArrowRight className="ml-2 w-4 h-4" />
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
