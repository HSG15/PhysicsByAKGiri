"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    isProcessing?: boolean;
    variant?: "danger" | "warning" | "info";
    requirePassword?: boolean;
    password?: string;
    onPasswordChange?: (value: string) => void;
}

export function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmText = "Confirm",
    cancelText = "Cancel",
    isProcessing = false,
    variant = "danger",
    requirePassword = false,
    password = "",
    onPasswordChange
}: ConfirmDialogProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !isOpen) return null;

    const variantStyles = {
        danger: {
            icon: AlertTriangle,
            iconBg: "bg-red-100 dark:bg-red-900/20",
            iconColor: "text-red-600",
            buttonBg: "bg-red-600 hover:bg-red-700",
            buttonText: "text-white"
        },
        warning: {
            icon: AlertTriangle,
            iconBg: "bg-yellow-100 dark:bg-yellow-900/20",
            iconColor: "text-yellow-600",
            buttonBg: "bg-yellow-600 hover:bg-yellow-700",
            buttonText: "text-white"
        },
        info: {
            icon: AlertTriangle,
            iconBg: "bg-blue-100 dark:bg-blue-900/20",
            iconColor: "text-blue-600",
            buttonBg: "bg-blue-600 hover:bg-blue-700",
            buttonText: "text-white"
        }
    };

    const style = variantStyles[variant];
    const Icon = style.icon;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-gray-200 dark:border-gray-800 scale-100 opacity-100">
                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-full ${style.iconBg} ${style.iconColor} flex-shrink-0`}>
                            <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                            <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                                {description}
                            </div>

                            {requirePassword && (
                                <div className="mt-4">
                                    <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Admin Password</label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => onPasswordChange?.(e.target.value)}
                                        placeholder="Enter admin password"
                                        className="w-full px-3 py-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-red-500 outline-none"
                                        autoFocus
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                        <button
                            onClick={onClose}
                            disabled={isProcessing}
                            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg font-medium transition-colors"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={isProcessing || (requirePassword && !password)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${style.buttonBg} ${style.buttonText} disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
