"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardShell from "@/components/DashboardShell";

export default function CreateStaffPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    employeeId: "",
    medicalLicenseNumber: "",
    department: "",
    mobileNumber: "",
    role: "DOCTOR"
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/auth/create-staff", form);

      setMessage(response.data.message);

      setForm({
        fullName: "",
        email: "",
        password: "",
        employeeId: "",
        medicalLicenseNumber: "",
        department: "",
        mobileNumber: "",
        role: "DOCTOR"
      });

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create account"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <DashboardShell
        title="Create Staff Account"
        description="Register a doctor or laboratory technician."
      >

        <div className="max-w-xl bg-white p-8 rounded-xl shadow-sm border">

          {message && (
            <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
              {message}
            </p>
          )}

          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="password"
              name="password"
              placeholder="Temporary Password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              name="employeeId"
              placeholder="Employee ID"
              value={form.employeeId}
              onChange={handleChange}
              maxLength={50}
              required
              className="w-full border p-3 rounded-lg"
            />

            <input
              name="medicalLicenseNumber"
              placeholder="Medical License Number"
              value={form.medicalLicenseNumber}
              onChange={handleChange}
              maxLength={100}
              required
              className="w-full border p-3 rounded-lg"
            />

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            >
              <option value="" disabled>Select Department</option>
              <option value="Ophthalmology">Ophthalmology</option>
              <option value="Vitreoretinal Unit">Vitreoretinal Unit</option>
              <option value="Medical Retina">Medical Retina</option>
              <option value="Retinal Imaging Unit">Retinal Imaging Unit</option>
            </select>

            <input
              type="tel"
              name="mobileNumber"
              placeholder="Mobile Number"
              value={form.mobileNumber}
              onChange={handleChange}
              pattern="\+?[0-9\s()-]{7,20}"
              required
              className="w-full border p-3 rounded-lg"
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="DOCTOR">Doctor</option>
              <option value="TECHNICIAN">Laboratory Technician</option>
            </select>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Staff Account"}
            </button>

          </form>

        </div>

      </DashboardShell>
    </ProtectedRoute>
  );
}