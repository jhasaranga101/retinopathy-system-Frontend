"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardShell from "@/components/DashboardShell";
import { Users, FlaskConical, FileUp } from "lucide-react";
import Link from "next/link";
export default function TechnicianDashboard() {
  return (
    <ProtectedRoute allowedRoles={["TECHNICIAN"]}>
      <DashboardShell
        title="Laboratory Technician Dashboard"
        description="Manage patient laboratory tests and results."
      >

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

      </DashboardShell>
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