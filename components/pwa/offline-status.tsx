"use client";

import { useState, useEffect } from "react";
import { WifiIcon, SignalSlashIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/hooks/use-mounted";

interface OfflineStatusProps {
  translations: {
    title: string;
    backOnline: string;
  };
}

export function OfflineStatus({ translations }: OfflineStatusProps) {
  const mounted = useMounted();
  const [isOnline, setIsOnline] = useState(true);
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    // Set initial online status
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowStatus(true);
      setTimeout(() => setShowStatus(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatus(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [mounted]);

  // Don't render anything until client-side hydration is complete
  if (!mounted || (!showStatus && isOnline)) {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed top-4 left-1/2 transform -translate-x-1/2 z-50",
        "animate-fade-in"
      )}
    >
      <div
        className={cn(
          "flex items-center space-x-2 px-4 py-2 rounded-full shadow-lg",
          isOnline
            ? "bg-green-100 text-green-800 border border-green-200"
            : "bg-red-100 text-red-800 border border-red-200"
        )}
      >
        {isOnline ? (
          <WifiIcon className="h-4 w-4" />
        ) : (
          <SignalSlashIcon className="h-4 w-4" />
        )}
        <span className="text-sm font-medium">
          {isOnline ? translations.backOnline : translations.title}
        </span>
      </div>
    </div>
  );
}
