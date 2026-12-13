"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { Users, UserPlus } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Administrator Dashboard</h1>
          <p className="mt-2 text-slate-500">
            Manage system users and staff accounts.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">

          <Link
            href="/admin/create-staff"
            className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md"
          >
            <UserPlus className="text-blue-600 mb-4" size={30} />
            <h3 className="font-bold text-lg">Create Staff Account</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Create doctor and laboratory technician accounts.
            </p>
          </Link>

 <Link
            href="/admin/usermanagement"
            className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md"
          >
        
            <Users className="text-blue-600 mb-4" size={30} />
            <h3 className="font-bold text-lg">User Management</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Manage system users.
            </p>
      
</Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}