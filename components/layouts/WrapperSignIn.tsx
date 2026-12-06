"use client";

import { useFormikSignIn } from "@/service/useFormikSignIn";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";

export const WrapperSignIn = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const formik = useFormikSignIn({ setLoading });

  return (
    <div className="flex min-h-screen items-center justify-center bg-sky-50 p-4">
      <form
        onSubmit={formik.handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-sky-100 bg-white p-6 shadow-sm"
      >
        <div className="text-center">
          <h1 className="text-xl font-bold text-slate-800">Masuk</h1>
          <p className="text-sm text-slate-400">BEKU BEKU QU</p>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-sm text-slate-600">
            Username
          </label>
          <input
            id="username"
            value={formik.values.username}
            onChange={formik.handleChange}
            autoComplete="username"
            required
            placeholder="Masukkan username"
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
          />
          {formik.errors.username && (
            <small className="text-sm text-red-500">
              {formik.errors.username}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm text-slate-600">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              autoComplete="current-password"
              required
              placeholder="Masukkan password"
              className="w-full rounded-xl border border-slate-200 py-2.5 pr-10 pl-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>
        {/* 
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )} */}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-sky-500 py-2.5 font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
};
