"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardShell from "@/components/DashboardShell";
import { Users, UserPlus } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <DashboardShell
        title="Administrator Dashboard"
        description="Manage system users and staff accounts."
      >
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
      </DashboardShell>
    </ProtectedRoute>
  );
}