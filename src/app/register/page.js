"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    sex: "",
    nic: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await register(form);
      setSuccess(response.message);

    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center text-blue-700">
          Patient Registration
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Create your patient account
        </p>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </p>
        )}

        {success && (
          <div className="bg-green-50 text-green-800 p-4 rounded-lg mb-4">
            <p>{success}</p>
            <Link href="/login" className="inline-block mt-3 text-blue-700 font-semibold">
              Go to login
            </Link>
          </div>
        )}

        {!success && (
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              maxLength={120}
              required
              className="w-full border rounded-lg p-3"
            />

            <input
              type="date"
              name="dateOfBirth"
              aria-label="Date of birth"
              value={form.dateOfBirth}
              onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)}
              required
              className="w-full border rounded-lg p-3"
            />

            <textarea
              name="address"
              placeholder="Residential Address"
              value={form.address}
              onChange={handleChange}
              maxLength={500}
              required
              rows={3}
              className="w-full border rounded-lg p-3"
            />

            <select
              name="sex"
              value={form.sex}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3 bg-white"
            >
              <option value="" disabled>Select sex</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>

            <input
              name="nic"
              placeholder="NIC Number"
              value={form.nic}
              onChange={handleChange}
              autoComplete="off"
              maxLength={12}
              pattern="([0-9]{9}[vVxX]|[0-9]{12})"
              title="Enter a valid NIC (9 digits followed by V/X, or 12 digits)"
              required
              className="w-full border rounded-lg p-3"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
              className="w-full border rounded-lg p-3"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
              className="w-full border rounded-lg p-3"
            />

            <input
              type="password"
              name="password"
              placeholder="Password (minimum 8 characters)"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
              className="w-full border rounded-lg p-3"
            />

            <p className="text-sm text-gray-500">
              Your NIC will be reviewed by an administrator. You can sign in after your account is verified.
            </p>

            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
        )}

        {!success && <p className="text-center mt-5 text-gray-600">
          Already registered?{" "}
          <Link href="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>}

      </div>
    </div>
  );
}