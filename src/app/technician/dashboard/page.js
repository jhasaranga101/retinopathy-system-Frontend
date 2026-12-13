"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { Users, FlaskConical, FileUp } from "lucide-react";
import Link from "next/link";
export default function TechnicianDashboard() {
  return (
    <ProtectedRoute allowedRoles={["TECHNICIAN"]}>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">
            Laboratory Technician Dashboard
          </h1>
          <p className="mt-2 text-slate-500">
            Manage patient laboratory tests and results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <DashboardCard
            icon={<Users size={30} />}
            title="Patients"
            description="View patients assigned for testing."
          />

          <DashboardCard
            icon={<FlaskConical size={30} />}
            title="Laboratory Tests"
            description="Enter glucose, HbA1c and blood pressure results."
          />

          <DashboardCard
            icon={<FileUp size={30} />}
            title="Upload Reports"
            description="Upload laboratory reports."
          />
          <Link href="/technician/patient-images">
  Patient Image Upload
</Link>

        </div>

      </div>
    </ProtectedRoute>
  );
}

function DashboardCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <div className="text-green-600 mb-4">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{description}</p>
    </div>
  );
}