"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LogOut, Activity, UserRound } from "lucide-react";

export default function DashboardShell({
  title,
  description,
  children
}) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-white border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div className="flex items-center gap-3">
            <Activity className="text-blue-600" size={30} />

            <div>
              <h1 className="font-bold text-lg text-blue-700">
                DR Management System
              </h1>

              <p className="text-xs text-gray-500">
                Healthcare Management Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">

            <div className="text-right hidden sm:block">
              <p className="font-semibold text-sm">
                {user?.fullName}
              </p>

              <p className="text-xs text-gray-500">
                {user?.role}
              </p>
            </div>

            {user?.role === "PATIENT" ? (
              <Link
                href="/patient/profile"
                aria-label="Edit patient profile"
                className="text-gray-500 hover:text-blue-600"
              >
                {user?.profilePicture?.secureUrl ? (
                  <Image
                    src={user.profilePicture.secureUrl}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    className="w-9 h-9 rounded-full object-cover"
                  />
                ) : (
                  <UserRound />
                )}
              </Link>
            ) : (
              <UserRound className="text-gray-500" />
            )}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">

        <h2 className="text-2xl font-bold text-gray-800">
          {title}
        </h2>

        <p className="text-gray-500 mt-2 mb-8">
          {description}
        </p>

        {children}

      </main>

    </div>
  );
}