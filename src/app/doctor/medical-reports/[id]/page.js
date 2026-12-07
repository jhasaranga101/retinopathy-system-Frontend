
"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  getMedicalReportById,
  reviewMedicalReport,
} from "@/services/medicalReportApi";

export default function DoctorReviewReportPage() {
  const { id } = useParams();
  const router = useRouter();

  const [report, setReport] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pdfError, setPdfError] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchReport = useCallback(async () => {
    try {
      setError("");

      const result = await getMedicalReportById(id);

      // Handle API response structure
      const data = result.data || result.report || result;

      console.log("Medical Report:", data);
      console.log("Cloudinary URL:", data.cloudinaryUrl);

      setReport(data);

      setTests(
        (data.tests || []).map((test) => ({
          test_name: test.test_name,
          parameters: (test.parameters || []).map((parameter) => ({
            parameter: parameter.parameter,
            value: parameter.value ?? "",
            unit: parameter.unit ?? "",
            reference_range: parameter.reference_range ?? "",
            status: parameter.status ?? "",
          })),
        }))
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load medical report."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) fetchReport();
  }, [id, fetchReport]);

  const updateParameter = (testIndex, parameterIndex, field, value) => {
    setTests((previousTests) =>
      previousTests.map((test, tIndex) => {
        if (tIndex !== testIndex) return test;

        return {
          ...test,
          parameters: test.parameters.map((parameter, pIndex) => {
            if (pIndex !== parameterIndex) return parameter;

            return {
              ...parameter,
              [field]: value,
            };
          }),
        };
      })
    );
  };

  const handleApprove = async () => {
    if (!window.confirm("Approve all reviewed parameters in this report?")) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const result = await reviewMedicalReport(id, {
        action: "approve",
        tests,
      });

      setMessage(
        result.message || "Medical report approved successfully."
      );

      setTimeout(() => {
        router.push("/doctor/medical-reports");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to approve medical report."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReject = async () => {
    if (!window.confirm("Reject this entire medical report?")) {
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const result = await reviewMedicalReport(id, {
        action: "reject",
      });

      setMessage(
        result.message || "Medical report rejected successfully."
      );

      setTimeout(() => {
        router.push("/doctor/medical-reports");
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to reject medical report."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p style={styles.loading}>Loading report...</p>;
  }

  if (error && !report) {
    return <p style={styles.error}>{error}</p>;
  }

  if (!report) {
    return <p>Medical report not found.</p>;
  }

  if (report.reviewStatus !== "pending_review") {
    return (
      <main style={styles.container}>
        <h2>This report is not waiting for review.</h2>
        <p>Current status: {report.reviewStatus}</p>
      </main>
    );
  }

  return (
    <main style={styles.container}>

      <button
        type="button"
        onClick={() => router.back()}
        style={styles.backButton}
      >
        Back
      </button>

      <h1>Review Medical Report</h1>

      {/* REPORT INFORMATION */}
      <div style={styles.infoCard}>
        <p>
          <strong>File:</strong> {report.fileName}
        </p>

        <p>
          <strong>Report date:</strong>{" "}
          {report.reportDate
            ? new Date(report.reportDate).toLocaleDateString()
            : "Not detected"}
        </p>

        <p>
          <strong>Patient ID:</strong>{" "}
          {report.patientId?._id || report.patientId}
        </p>
      </div>

      {/* CLOUDINARY PDF PREVIEW */}
      <section style={styles.pdfSection}>
        <h2>Original Medical Report</h2>

        {report.cloudinaryUrl ? (
          <>
            {!pdfError ? (
              <iframe
                src={report.cloudinaryUrl}
                title="Original Medical Report PDF"
                width="100%"
                height="650px"
                onError={() => setPdfError(true)}
                style={styles.pdfViewer}
              />
            ) : (
              <p style={styles.pdfError}>
                Unable to display PDF preview.
                Please open the original file using the link below.
              </p>
            )}

            <a
              href={report.cloudinaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.pdfLink}
            >
              Open Original PDF
            </a>
          </>
        ) : (
          <p style={styles.pdfError}>
            Cloudinary PDF URL is not available.
          </p>
        )}
      </section>

      {/* EXTRACTED PARAMETERS */}
      <h2>Extracted Medical Parameters</h2>

      <p>
        Check and correct the extracted values before approval.
      </p>

      {tests.map((test, testIndex) => (
        <section key={testIndex} style={styles.testCard}>

          <h3>{test.test_name}</h3>

          <div style={styles.parameterList}>
            {test.parameters.map((parameter, parameterIndex) => (
              <div
                key={parameterIndex}
                style={styles.parameterCard}
              >
                <h4>{parameter.parameter}</h4>

                <label style={styles.label}>
                  Value
                  <input
                    type="text"
                    value={parameter.value}
                    onChange={(e) =>
                      updateParameter(
                        testIndex,
                        parameterIndex,
                        "value",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  Unit
                  <input
                    type="text"
                    value={parameter.unit}
                    onChange={(e) =>
                      updateParameter(
                        testIndex,
                        parameterIndex,
                        "unit",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  Reference Range
                  <input
                    type="text"
                    value={parameter.reference_range}
                    onChange={(e) =>
                      updateParameter(
                        testIndex,
                        parameterIndex,
                        "reference_range",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  Status
                  <input
                    type="text"
                    value={parameter.status}
                    onChange={(e) =>
                      updateParameter(
                        testIndex,
                        parameterIndex,
                        "status",
                        e.target.value
                      )
                    }
                    style={styles.input}
                  />
                </label>
              </div>
            ))}
          </div>
        </section>
      ))}

      {error && <p style={styles.error}>{error}</p>}
      {message && <p style={styles.success}>{message}</p>}

      {/* ACTION BUTTONS */}
      <div style={styles.actions}>
        <button
          type="button"
          onClick={handleApprove}
          disabled={saving || tests.length === 0}
          style={styles.approveButton}
        >
          {saving ? "Processing..." : "Approve All Parameters"}
        </button>

        <button
          type="button"
          onClick={handleReject}
          disabled={saving}
          style={styles.rejectButton}
        >
          {saving ? "Processing..." : "Reject Entire Report"}
        </button>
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

  loading: {
    padding: "30px",
  },

  backButton: {
    padding: "9px 16px",
    border: "1px solid #d1d5db",
    background: "#ffffff",
    borderRadius: "8px",
    cursor: "pointer",
  },

  infoCard: {
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    margin: "20px 0",
  },

  pdfSection: {
    marginTop: "25px",
    marginBottom: "30px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    background: "#ffffff",
  },

  pdfViewer: {
    display: "block",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginTop: "15px",
    background: "#f8fafc",
  },

  pdfLink: {
    display: "inline-block",
    marginTop: "15px",
    padding: "10px 16px",
    background: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "7px",
  },

  pdfError: {
    color: "#dc2626",
    marginTop: "15px",
  },

  testCard: {
    padding: "20px",
    marginTop: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
  },

  parameterList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "16px",
  },

  parameterCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "16px",
  },

  label: {
    display: "block",
    fontSize: "14px",
    marginTop: "12px",
  },

  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    marginTop: "6px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
  },

  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
    marginTop: "30px",
  },

  approveButton: {
    padding: "13px 20px",
    background: "#15803d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  rejectButton: {
    padding: "13px 20px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  error: {
    color: "red",
    marginTop: "16px",
  },

  success: {
    color: "green",
    marginTop: "16px",
  },
};
