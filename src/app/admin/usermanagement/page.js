
"use client";

import { useEffect, useState } from "react";
import {
  getAllPatients,
  getAllDoctors,
  assignDoctor,
  verifyPatient
} from "@/services/adminApi";

export default function AdminPatientsPage() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [selectedDoctors, setSelectedDoctors] = useState({});
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [verifyingId, setVerifyingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const loadPatients = async () => {
      try {
        const [patientData, doctorData] = await Promise.all([
          getAllPatients(),
          getAllDoctors()
        ]);
        if (!active) return;

        const patientList = patientData.patients || [];
        setError("");
        setPatients(patientList);
        setDoctors(doctorData.doctors || []);

        const initialSelections = {};
        patientList.forEach((patient) => {
          initialSelections[patient._id] =
            patient.assignedDoctor?._id ||
            patient.assignedDoctor ||
            "";
        });
        setSelectedDoctors(initialSelections);
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message ||
          "Failed to load patient information"
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPatients();
    return () => {
      active = false;
    };
  }, []);

  // Handle dropdown change
  const handleDoctorChange = (patientId, doctorId) => {
    setSelectedDoctors((prev) => ({
      ...prev,
      [patientId]: doctorId
    }));

    setSuccess("");
    setError("");
  };

  // Assign or change doctor
  const handleAssignDoctor = async (patientId) => {
    const doctorId = selectedDoctors[patientId];

    if (!doctorId) {
      setError("Please select a doctor");
      return;
    }

    try {
      setSavingId(patientId);
      setError("");
      setSuccess("");

      await assignDoctor(patientId, doctorId);

      const selectedDoctor = doctors.find(
        (doctor) => doctor._id === doctorId
      );

      // Update patient list without reloading the page
      setPatients((prev) =>
        prev.map((patient) =>
          patient._id === patientId
            ? {
                ...patient,
                assignedDoctor: selectedDoctor
              }
            : patient
        )
      );

      setSuccess("Doctor assignment saved successfully.");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to assign doctor"
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleVerifyPatient = async (patientId) => {
    try {
      setVerifyingId(patientId);
      setError("");
      setSuccess("");

      const response = await verifyPatient(patientId);
      setPatients((prev) =>
        prev.map((patient) =>
          patient._id === patientId
            ? { ...patient, ...response.patient }
            : patient
        )
      );
      setSuccess(response.message || "Patient account verified successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to verify patient account"
      );
    } finally {
      setVerifyingId(null);
    }
  };

  // Search patients
  const filteredPatients = patients.filter((patient) => {
    const searchText = search.toLowerCase();

    return (
      patient.fullName?.toLowerCase().includes(searchText) ||
      patient.email?.toLowerCase().includes(searchText) ||
      patient.phone?.toLowerCase().includes(searchText) ||
      patient.nic?.toLowerCase().includes(searchText)
    );
  });

  const assignedCount = patients.filter(
    (patient) => patient.assignedDoctor
  ).length;

  const unassignedCount = patients.length - assignedCount;
  const pendingCount = patients.filter(
    (patient) => patient.accountStatus !== "VERIFIED"
  ).length;

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading patient information...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Patient Management
        </h1>

        <p className="text-gray-500 mt-1">
          Verify patient identities and manage doctor assignments.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <div className="bg-white rounded-xl shadow-sm border p-5">
          <p className="text-sm text-gray-500">
            Total Patients
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {patients.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5">
          <p className="text-sm text-gray-500">
            Assigned Patients
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {assignedCount}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5">
          <p className="text-sm text-gray-500">
            Unassigned Patients
          </p>

          <h2 className="text-3xl font-bold text-orange-500 mt-2">
            {unassignedCount}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-5">
          <p className="text-sm text-gray-500">
            Pending Verification
          </p>

          <h2 className="text-3xl font-bold text-orange-500 mt-2">
            {pendingCount}
          </h2>
        </div>

      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg">
          {success}
        </div>
      )}

      {/* Patient table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

        <div className="p-5 border-b flex flex-col md:flex-row justify-between gap-4">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Registered Patients
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Review submitted NIC details, verify accounts, and assign doctors.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search patients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 md:w-72"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Patient</th>
                <th className="px-5 py-4">NIC / Date of birth</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Assigned Doctor</th>
                <th className="px-5 py-4">Account</th>
                <th className="px-5 py-4">Assignment</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredPatients.length === 0 ? (

                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-10 text-gray-500"
                  >
                    No patients found.
                  </td>
                </tr>

              ) : (

                filteredPatients.map((patient) => {

                  const currentDoctorId =
                    patient.assignedDoctor?._id ||
                    patient.assignedDoctor ||
                    "";

                  const selectedDoctorId =
                    selectedDoctors[patient._id] ?? currentDoctorId;

                  const isAssigned = Boolean(currentDoctorId);
                  const isVerified = patient.accountStatus === "VERIFIED";

                  const hasChanged =
                    selectedDoctorId !== currentDoctorId;

                  const isSaving = savingId === patient._id;
                  const isVerifying = verifyingId === patient._id;

                  return (
                    <tr
                      key={patient._id}
                      className="hover:bg-gray-50"
                    >

                      {/* Patient name */}
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-800">
                          {patient.fullName}
                        </div>

                        <div className="text-xs text-gray-400 mt-1">
                          {patient._id}
                        </div>
                      </td>

                      {/* Submitted identity details for administrator review */}
                      <td className="px-5 py-4 text-gray-600">
                        <div>{patient.nic || "Not provided"}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {patient.dateOfBirth
                            ? new Date(patient.dateOfBirth).toLocaleDateString()
                            : "Date of birth not provided"}
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-5 py-4 text-gray-600">
                        {patient.email}
                      </td>

                      {/* Phone */}
                      <td className="px-5 py-4 text-gray-600">
                        {patient.phone || "Not provided"}
                      </td>

                      {/* Doctor dropdown */}
                      <td className="px-5 py-4">

                        <select
                          value={selectedDoctorId}
                          onChange={(e) =>
                            handleDoctorChange(
                              patient._id,
                              e.target.value
                            )
                          }
                          disabled={isSaving || !isVerified || !patient.isActive}
                          className="border border-gray-300 rounded-lg px-3 py-2 w-48 bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500"
                        >

                          <option value="">
                            Select Doctor
                          </option>

                          {doctors.map((doctor) => (
                            <option
                              key={doctor._id}
                              value={doctor._id}
                            >
                              Dr. {doctor.fullName}
                            </option>
                          ))}

                        </select>

                      </td>

                      {/* Account verification status */}
                      <td className="px-5 py-4">
                        {isVerified ? (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            Verified
                          </span>
                        ) : (
                          <button
                            onClick={() => handleVerifyPatient(patient._id)}
                            disabled={isVerifying}
                            className="px-3 py-1 rounded-lg text-xs font-medium bg-orange-100 text-orange-800 hover:bg-orange-200 disabled:opacity-50"
                          >
                            {isVerifying ? "Verifying..." : "Verify NIC"}
                          </button>
                        )}
                      </td>

                      {/* Assignment status */}
                      <td className="px-5 py-4">
                        {isAssigned ? (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            Assigned
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                            Not Assigned
                          </span>
                        )}

                      </td>

                      {/* Assign button */}
                      <td className="px-5 py-4">

                        <button
                          onClick={() =>
                            handleAssignDoctor(patient._id)
                          }
                          disabled={
                            !selectedDoctorId ||
                            !isVerified ||
                            !patient.isActive ||
                            !hasChanged ||
                            isSaving
                          }
                          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                        >

                          {isSaving
                            ? "Saving..."
                            : isAssigned
                              ? "Change Doctor"
                              : "Assign Doctor"}

                        </button>

                      </td>

                    </tr>
                  );
                })

              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="p-4 border-t text-sm text-gray-500">
          Showing {filteredPatients.length} of {patients.length} patients
        </div>

      </div>

    </div>
  );
}
