"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Users, FileText, Activity } from "lucide-react";

export default function DoctorDashboard() {
  return (
    <ProtectedRoute allowedRoles={["DOCTOR"]}>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Doctor Dashboard</h1>
          <p className="mt-2 text-slate-500">
            Manage patient examinations and medical reports.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/doctor/patients" className="block">
            <DashboardCard
              icon={<Users size={30} />}
              title="Patients"
              description="View and manage patient records."
            />
          </Link>

          <Link href="/doctor/patient-images" className="block">
            <DashboardCard
              icon={<Activity size={30} />}
              title="DR Examinations"
              description="Review retinal image examination results."
            />
          </Link>

          <Link href="/doctor/medical-reports/" className="block">
            <DashboardCard
              icon={<FileText size={30} />}
              title="Medical Reports"
              description="Review and create medical reports."
            />
          </Link>

          <Link href="/doctor/patient-images" className="block">
            <DashboardCard
              icon={<Activity size={30} />}
              title="Patient Eye Images"
              description="View and assess patient retinal images."
            />
          </Link>
        </div>
      </div>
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