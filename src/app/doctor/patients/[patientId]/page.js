"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getMyPatients } from "@/services/doctorApi";
import { patientImageService } from "@/services/patientImageService";

const sections = [
  { id: "details", label: "Patient Details" },
  { id: "fundus", label: "Fundus Analysis" },
  { id: "oct", label: "OCT Analysis" },
  { id: "octa", label: "OCTA Analysis" },
];

const imageTypesBySection = {
  fundus: ["Fundus Image", "Fundus Angiography"],
  oct: ["OCT Image"],
  octa: ["OCTA Image"],
};

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString() : "Not provided";

export default function DoctorPatientDetailPage() {
  const { patientId } = useParams();
  const [patient, setPatient] = useState(null);
  const [imageSets, setImageSets] = useState([]);
  const [activeSection, setActiveSection] = useState("details");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    let active = true;

    const loadPatientWorkspace = async () => {
      const [patientsResult, imagesResult] = await Promise.allSettled([
        getMyPatients(),
        patientImageService.getDoctorImageSets(),
      ]);

      if (!active) return;

      if (patientsResult.status === "fulfilled") {
        const patientList = patientsResult.value.patients || [];
        const selectedPatient = patientList.find(
          (item) => String(item._id) === String(patientId)
        );

        if (selectedPatient) {
          setPatient(selectedPatient);
        } else {
          setError("Patient not found or not assigned to your care.");
        }
      } else {
        setError(
          patientsResult.reason?.response?.data?.message ||
            "Unable to load patient details."
        );
      }

      if (imagesResult.status === "fulfilled") {
        setImageSets(imagesResult.value.imageSets || []);
      } else {
        setImageError(
          imagesResult.reason?.message || "Unable to load patient images."
        );
      }

      setLoading(false);
    };

    loadPatientWorkspace();

    return () => {
      active = false;
    };
  }, [patientId]);

  const patientImageSets = useMemo(
    () =>
      imageSets.filter((imageSet) => {
        const imagePatientId =
          typeof imageSet.patientId === "object"
            ? imageSet.patientId?._id
            : imageSet.patientId;
        return String(imagePatientId) === String(patientId);
      }),
    [imageSets, patientId]
  );

  const selectedImageSets =
    activeSection === "details"
      ? []
      : patientImageSets.filter((imageSet) =>
          imageTypesBySection[activeSection]?.includes(imageSet.imageType)
        );

  return (
    <ProtectedRoute allowedRoles={["DOCTOR"]}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <Link
            href="/doctor/patients"
            className="text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            &larr; Back to My Patients
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {patient?.fullName || "Patient Workspace"}
          </h1>
          {patient?.patientCode && (
            <p className="mt-1 font-mono text-sm font-semibold text-[#1D4ED8]">
              {patient.patientCode}
            </p>
          )}
        </div>

        <nav
          aria-label="Patient sections"
          className="mb-6 flex gap-1 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-sm"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              aria-current={activeSection === section.id ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition sm:flex-1 ${
                activeSection === section.id
                  ? "bg-[#0F52BA] text-white"
                  : "text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0F52BA]"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <section className="min-h-[420px] rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 border-b border-[#E2E8F0] pb-5">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {sections.find((section) => section.id === activeSection)?.label}
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                {activeSection === "details"
                  ? "Patient information and contact details."
                  : "Review images uploaded for this examination type."}
              </p>
            </div>

            {loading && (
              <p className="py-12 text-center text-sm text-[#64748B]">
                Loading patient workspace...
              </p>
            )}

            {!loading && error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {!loading && patient && activeSection === "details" && (
              <dl className="grid gap-4 sm:grid-cols-2">
                <Detail label="Patient ID" value={patient.patientCode} />
                <Detail label="Full name" value={patient.fullName} />
                <Detail label="NIC" value={patient.nic} />
                <Detail label="Date of birth" value={formatDate(patient.dateOfBirth)} />
                <Detail label="Sex" value={patient.sex} />
                <Detail label="Email" value={patient.email} />
                <Detail label="Phone" value={patient.phone} />
                <Detail label="Address" value={patient.address} />
              </dl>
            )}

            {!loading && patient && activeSection !== "details" && (
              <>
                {imageError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                    {imageError}
                  </div>
                ) : selectedImageSets.length === 0 ? (
                  <div className="rounded-xl bg-[#F8FAFC] px-5 py-12 text-center">
                    <h3 className="font-bold text-[#0F172A]">
                      No images available
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B]">
                      Uploaded images for this section will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {selectedImageSets.map((imageSet) => (
                      <article
                        key={imageSet._id}
                        className="rounded-xl border border-[#E2E8F0] p-4"
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-semibold text-[#0F172A]">
                            {imageSet.imageType}
                          </h3>
                          <span className="text-xs text-[#64748B]">
                            Uploaded {formatDate(imageSet.createdAt)}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                          {(imageSet.images || []).map((image, index) => (
                            <a
                              key={image.publicId || image._id || index}
                              href={image.url}
                              target="_blank"
                              rel="noreferrer"
                              className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]"
                            >
                              <Image
                                src={image.url}
                                alt={`${imageSet.imageType}, image ${index + 1}`}
                                width={640}
                                height={480}
                                unoptimized
                                className="h-52 w-full object-contain"
                              />
                              <span className="block px-3 py-2 text-xs font-semibold text-[#475569]">
                                View image {index + 1}
                              </span>
                            </a>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
        </section>
      </div>
    </ProtectedRoute>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-xl bg-[#F8FAFC] p-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
        {label}
      </dt>
      <dd className="mt-1 break-words text-sm font-semibold text-[#0F172A]">
        {value || "Not provided"}
      </dd>
    </div>
  );
}
