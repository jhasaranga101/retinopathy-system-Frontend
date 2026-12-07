
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getPendingMedicalReports } from "@/services/medicalReportApi";

export default function DoctorMedicalReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPendingReports = useCallback(async () => {
    try {
      setError("");

      const result = await getPendingMedicalReports();

    const reportList = Array.isArray(result)
  ? result
  : result.data || result.reports || [];

setReports(reportList);

      setReports(reportList);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load pending reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingReports();
  }, [fetchPendingReports]);

  return (
    <main style={styles.container}>
      <h1>Pending Medical Reports</h1>
      <p>Review extracted medical parameters submitted by patients.</p>

      {loading && <p>Loading pending reports...</p>}

      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && reports.length === 0 && (
        <p>No reports are waiting for review.</p>
      )}

      <div style={styles.list}>
        {reports.map((report) => (
          <div key={report._id} style={styles.card}>
            <div>
              <h3>{report.fileName}</h3>

              <p>
                Report date:{" "}
                {report.reportDate
                  ? new Date(report.reportDate).toLocaleDateString()
                  : "Not detected"}
              </p>

              <p>
                Patient ID: {report.patientId?._id || report.patientId}
              </p>

              <p>
                Status: {report.reviewStatus}
              </p>
            </div>

            <Link
              href={`/doctor/medical-reports/${report._id}`}
              style={styles.button}
            >
              Review Report
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

const styles = {
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "30px",
  },
  list: {
    display: "grid",
    gap: "16px",
    marginTop: "24px",
  },
  card: {
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    background: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  button: {
    background: "#2563eb",
    color: "#ffffff",
    padding: "10px 16px",
    borderRadius: "8px",
    textDecoration: "none",
  },
  error: {
    color: "red",
  },
};
