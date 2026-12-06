"use client";

import { useMutateSignUp } from "@/service/tanstackQuery/mutate/useMutateSignUp";
import { useFormikCreateUser } from "@/service/useFormikCreateUser";
import Link from "next/link";
import React from "react";

export const WrapperSignUp = () => {
  const { mutate, data, isPending } = useMutateSignUp();

  console.log(data);
  const formik = useFormikCreateUser({ mutate });

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 shadow"
      >
        <h1 className="text-2xl font-semibold">Daftar</h1>

        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium">
            Nama
          </label>
          <input
            id="name"
            type="text"
            required
            autoComplete="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
          />
          {formik.errors.name && (
            <small className="text-red-500">{formik.errors.name}</small>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
          />
          {formik.errors.email && (
            <small className="text-red-500">{formik.errors.email}</small>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="username" className="text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            type="text"
            required
            autoComplete="username"
            value={formik.values.username}
            onChange={formik.handleChange}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
          />
          {formik.errors.username && (
            <small className="text-red-500">{formik.errors.username}</small>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="role" className="text-sm font-medium">
            Role
          </label>
          <select
            id="role"
            name="role"
            value={formik.values.role}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full rounded-md border px-3 py-2"
          >
            <option value="kasir">Kasir</option>
            <option value="admin">Admin</option>
          </select>
          {formik.touched.role && formik.errors.role && (
            <small className="text-red-500">{formik.errors.role}</small>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
          />
          {formik.errors.password && (
            <small className="text-red-500">{formik.errors.password}</small>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-md bg-black py-2 text-white disabled:opacity-50"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-gray-600">
          Sudah punya akun?{" "}
          <Link href="/sign-in" className="underline">
            Masuk
          </Link>
        </p>
      </form>
    </main>
  );
};
