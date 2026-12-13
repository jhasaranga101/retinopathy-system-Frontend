"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardShell from "@/components/DashboardShell";
import { Users, FileText, Activity } from "lucide-react";

export default function DoctorDashboard() {
  return (
    <ProtectedRoute allowedRoles={["DOCTOR"]}>
      <DashboardShell
        title="Doctor Dashboard"
        description="Manage patient examinations and medical reports."
      >
        <div className="grid md:grid-cols-3 gap-6">
       
    <DashboardCard
      icon={<Users size={30} />}
      title="Patients"
      description="View and manage patient records."
    />


          <DashboardCard
            icon={<Activity size={30} />}
            title="DR Examinations"
            description="Review retinal image examination results."
          />

          <Link href="/doctor/medical-reports/" className="block">
            <DashboardCard
              icon={<FileText size={30} />}
              title="Medical Reports"
              description="Review and create medical reports."
            />
          </Link>

          <Link href="/doctor/patient-images">
  Patient Eye Images
</Link>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}

function DashboardCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow h-full">
      <div className="text-blue-600 mb-4">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{description}</p>
    </div>
  );
}