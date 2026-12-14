
"use client";

import { usePathname } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DoctorLayout({ children }) {
  const pathname = usePathname();
  const isPatientDetail =
    /^\/doctor\/patients\/[^/]+\/?$/.test(pathname || "");

  return (
    <DashboardLayout
      hideSidebar={!isPatientDetail}
      hideSidebarBrand={isPatientDetail}
      navOverSidebar={isPatientDetail}
      showTopNavLinks
      navItems={[
        { label: "Dashboard", href: "/doctor/dashboard" },
        { label: "MY Patients", href: "/doctor/patients" },
        { label: "Medical Reports", href: "/doctor/medical-reports" },
        { label: "Settings", href: "/doctor/patient-images" },
      ]}
    >
      {children}
    </DashboardLayout>
  );
}
