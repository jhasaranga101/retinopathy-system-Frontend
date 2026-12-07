
"use client";

import { useCallback, useEffect, useState } from "react";
import MedicalReportUpload from "@/components/medical-reports/MedicalReportUpload";
import MedicalReportList from "@/components/medical-reports/MedicalReportList";
import { getMedicalReports } from "@/services/medicalReportApi";

export default function PatientMedicalReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = useCallback(async () => {
    try {
      setError("");

      const result = await getMedicalReports();

      const reportList = Array.isArray(result)
        ? result
        : result.reports || [];

      setReports(reportList);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load medical reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return (
    <main style={styles.container}>
      <h1>My Medical Reports</h1>

      <p>
        Upload your laboratory reports and view extracted
        diabetes-related medical parameters.
      </p>

      <MedicalReportUpload onUploadSuccess={fetchReports} />

      <h2>Report History</h2>

      {loading ? (
        <p>Loading reports...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <MedicalReportList reports={reports} />
      )}
    </main>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
};
