"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardShell from "@/components/DashboardShell";
import { FileText, Activity, HeartPulse } from "lucide-react";

export default function PatientDashboard() {
  return (
    <ProtectedRoute allowedRoles={["PATIENT"]}>
      <DashboardShell
        title="Patient Dashboard"
        description="View your health information and DR screening results."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DashboardCard
            icon={<Activity size={30} />}
            title="DR Screening"
            description="View your diabetic retinopathy screening results."
          />

          <DashboardCard
            icon={<HeartPulse size={30} />}
            title="Health Parameters"
            description="View your blood glucose, HbA1c and blood pressure."
          />

          <Link href="/patient/medical-reports" className="block">
            <DashboardCard
              icon={<FileText size={30} />}
              title="Medical Reports"
              description="View doctor-reviewed medical reports."
            />
          </Link>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}

function DashboardCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow h-full">
      <div className="text-purple-600 mb-4">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{description}</p>
    </div>
  );
}