"use client";

import { useSelector } from "react-redux";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProfile } from "@/store/slices/userSlice";

// ─── Password strength scorer ────────────────────────────────────────────────
function getStrength(pw) {
  if (!pw) return null;
  const score =
    (pw.length >= 8 ? 1 : 0) +
    (/[A-Z]/.test(pw) ? 1 : 0) +
    (/[0-9!@#$%^&*]/.test(pw) ? 1 : 0);
  const map = [
    { label: "Weak",   color: "bg-red-400",    bars: 1 },
    { label: "Fair",   color: "bg-amber-400",  bars: 2 },
    { label: "Strong", color: "bg-teal-500",   bars: 3 },
  ];
  return map[score - 1] ?? map[0];
}

// ─── Tiny sub-components ─────────────────────────────────────────────────────
function Field({ label, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
        {label}
      </label>
      {children}
      {error && <p className="text-[12px] text-red-600">{error}</p>}
      {hint && !error && <p className="text-[12px] text-gray-400">{hint}</p>}
    </div>
  );
}

function PasswordInput({ id, placeholder, value, onChange, error }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-gray-50 border rounded-lg px-3 py-2 pr-10 text-[14px] text-gray-800 outline-none transition
          focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15
          ${error ? "border-red-400 ring-2 ring-red-400/15" : "border-gray-200"}`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        tabIndex={-1}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
      >
        {show ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ProfileForm() {
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [saved,   setSaved]   = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
    if (saved) setSaved(false);
  };

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.name.trim())           e.name  = "Name is required";
    if (!form.email.includes("@"))   e.email = "Enter a valid email address";

    if (form.newPassword) {
      if (form.newPassword.length < 6)
        e.newPassword = "Must be at least 6 characters";
      if (!form.currentPassword)
        e.currentPassword = "Required when setting a new password";
      if (form.confirmPassword && form.confirmPassword !== form.newPassword)
        e.confirmPassword = "Passwords do not match";
    }
    return e;
  };

  // ── Submit ──────────────────────────────────────────────────────────────────
const dispatch = useDispatch();

const handleSubmit = async () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    setLoading(true);

    const res = await dispatch(updateProfile(form));

    if (res.meta.requestStatus === "fulfilled") {
      setSaved(true);

      setForm((f) => ({
        ...f,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
    } else {
      setErrors({
        _global: res.payload || "Failed to update profile",
      });
    }

  } catch (err) {
    console.error(err);
    setErrors({ _global: "Something went wrong" });
  } finally {
    setLoading(false);
  }
};

  const strength = getStrength(form.newPassword);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

      {/* ── Personal information ───────────────────────────────────────────── */}
      <div className="px-6 pt-5 pb-1">
        <p className="text-[15px] font-medium text-gray-800">Personal information</p>
        <p className="text-[13px] text-gray-400 mt-0.5">Update your name and email address</p>
      </div>

      <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full name" error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Your full name"
            className={`bg-gray-50 border rounded-lg px-3 py-2 text-[14px] text-gray-800 outline-none transition
              focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15
              ${errors.name ? "border-red-400 ring-2 ring-red-400/15" : "border-gray-200"}`}
          />
        </Field>

        <Field label="Role">
          <div className="flex items-center gap-2 bg-teal-50 border border-teal-100 rounded-lg px-3 py-2">
            <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
            <span className="text-[14px] font-medium text-teal-800">{user?.role || "Administrator"}</span>
          </div>
        </Field>

        <Field label="Email address" error={errors.email} className="md:col-span-2">
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@example.com"
            className={`bg-gray-50 border rounded-lg px-3 py-2 text-[14px] text-gray-800 outline-none transition
              focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15
              ${errors.email ? "border-red-400 ring-2 ring-red-400/15" : "border-gray-200"}`}
          />
        </Field>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mx-6" />

      {/* ── Password ──────────────────────────────────────────────────────── */}
      <div className="px-6 pt-5 pb-1">
        <p className="text-[15px] font-medium text-gray-800">Password &amp; security</p>
        <p className="text-[13px] text-gray-400 mt-0.5">Leave blank to keep your current password</p>
      </div>

      <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Current password" error={errors.currentPassword} className="md:col-span-2">
          <PasswordInput
            id="currentPassword"
            placeholder="Enter current password"
            value={form.currentPassword}
            onChange={set("currentPassword")}
            error={errors.currentPassword}
          />
        </Field>

        <Field label="New password" error={errors.newPassword}>
          <PasswordInput
            id="newPassword"
            placeholder="At least 6 characters"
            value={form.newPassword}
            onChange={set("newPassword")}
            error={errors.newPassword}
          />
        </Field>

        <Field label="Confirm new password" error={errors.confirmPassword}>
          <PasswordInput
            id="confirmPassword"
            placeholder="Repeat new password"
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            error={errors.confirmPassword}
          />
        </Field>

        {/* Strength meter */}
        {form.newPassword && strength && (
          <div className="md:col-span-2">
            <div className="flex gap-1.5 mb-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    i <= strength.bars ? strength.color : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className={`text-[12px] font-medium ${
              strength.bars === 1 ? "text-red-500" :
              strength.bars === 2 ? "text-amber-500" : "text-teal-600"
            }`}>
              {strength.label} password
            </p>
          </div>
        )}
      </div>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between">
        {errors._global && (
          <p className="text-[13px] text-red-600">{errors._global}</p>
        )}
        {saved && !errors._global && (
          <div className="flex items-center gap-2 text-[13px] text-teal-700">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="7" fill="#0F6E56" />
              <path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Saved successfully
          </div>
        )}
        {!errors._global && !saved && <span />}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="ml-auto bg-teal-700 hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-[13px] font-medium px-5 py-2 rounded-lg transition-colors"
        >
          {loading ? "Saving..." : "Save changes"}
        </button>
      </div>

    </div>
  );
}