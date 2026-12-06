"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

type Method = "tunai" | "qris";

export type PaymentResult = {
  method: Method;
  total: number;
  cash?: number;
  change?: number;
  paidAt: Date;
};

const QRIS_IMAGE = "/qris.png"; // sementara: taruh gambar QR di folder public
const QUICK_AMOUNTS = [20000, 50000, 100000];
const rp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

const Modal = ({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h2 className="text-base font-semibold text-slate-800">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const Bill = ({
  product,
  onPaid,
  onRemove,
}: {
  product: productItems[];
  onPaid?: (result: PaymentResult) => void;
  onRemove?: (id: number) => void;
}) => {
  const [modal, setModal] = useState<"none" | "detail" | "qris">("none");
  const [method, setMethod] = useState<Method>("tunai");
  const [cashRaw, setCashRaw] = useState("");
  const [openedAt, setOpenedAt] = useState<Date | null>(null);

  const total = useMemo(
    () => product.reduce((sum, i) => sum + i.price * i.qty, 0),
    [product],
  );
  const totalQty = product.reduce((sum, i) => sum + i.qty, 0);

  const cash = Number(cashRaw || 0);
  const change = cash - total;

  const close = () => {
    setModal("none");
    setMethod("tunai");
    setCashRaw("");
  };

  const openDetail = () => {
    setOpenedAt(new Date()); // dibuat saat klik, bukan saat render
    setModal("detail");
  };

  const finish = (result: Omit<PaymentResult, "paidAt">) => {
    onPaid?.({ ...result, paidAt: new Date() });
    close();
  };

  const dateText = openedAt
    ? openedAt.toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "";

  return (
    <div className="lg:flex hidden h-full w-full flex-col bg-white font-mono text-sm text-slate-700">
      {/* Header struk */}
      <div className="px-4 pt-4 text-center">
        <h2 className="text-lg font-bold tracking-widest text-slate-800">
          BEKU BEKU QU
        </h2>
        <p className="text-xs text-slate-400">Rincian Pesanan</p>
        <div className="mt-3 border-t-2 border-dashed border-slate-200" />
      </div>

      {/* Daftar item */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {product.length === 0 ? (
          <p className="py-10 text-center text-slate-400">
            Belum ada produk dipilih
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {product.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3"
              >
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-semibold text-slate-800">
                    {item.name ?? "Tanpa Nama"}
                  </span>
                  <span className="text-xs text-slate-400">
                    {item.qty} x {rp(item.price)}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-semibold">
                    {rp(item.price * item.qty)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemove?.(item.id)}
                    aria-label={`Hapus ${item.name ?? "produk"}`}
                    className="inline-flex size-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500 active:scale-95"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: total dan tombol */}
      <div className="px-4 pb-4">
        <div className="border-t-2 border-dashed border-slate-200 pt-3">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Jumlah item</span>
            <span>{totalQty}</span>
          </div>
          <div className="mt-1 flex justify-between text-base font-bold text-slate-800">
            <span>TOTAL</span>
            <span>{rp(total)}</span>
          </div>
        </div>

        <Button
          className="mt-3 w-full bg-blue-500 p-1 text-white hover:bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400"
          variant="outline"
          disabled={product.length === 0}
          onClick={openDetail}
        >
          Bayar
        </Button>
      </div>

      {/* Modal 1: detail bill + metode pembayaran */}
      <Modal
        open={modal === "detail"}
        onClose={close}
        title="Detail Pembayaran"
      >
        <div className="flex flex-col gap-4 p-5">
          <div className="rounded-xl border border-dashed border-slate-300 p-4">
            <p className="text-center font-bold tracking-widest">
              BEKU BEKU QU
            </p>
            <p className="mb-3 text-center text-xs text-slate-400">
              {dateText}
            </p>

            <div className="flex flex-col gap-2">
              {product.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3"
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-semibold text-slate-800">
                      {item.name ?? "Tanpa Nama"}
                    </span>
                    <span className="text-xs text-slate-400">
                      {item.qty} x {rp(item.price)}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-semibold">
                      {rp(item.price * item.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove?.(item.id)}
                      aria-label={`Hapus ${item.name ?? "produk"}`}
                      className="inline-flex size-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500 active:scale-95"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between border-t border-dashed border-slate-300 pt-3 font-bold">
              <span>TOTAL</span>
              <span>{rp(total)}</span>
            </div>
          </div>

          {/* Pilih metode */}
          <div className="grid grid-cols-2 gap-2">
            {(["tunai", "qris"] as Method[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                  method === m
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                {m === "tunai" ? "Tunai" : "QRIS"}
              </button>
            ))}
          </div>

          {method === "tunai" ? (
            <div className="flex flex-col gap-3">
              <div>
                <label className="mb-1 block text-xs text-slate-500">
                  Uang diterima
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 px-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                  <span className="text-slate-400">Rp</span>
                  <input
                    inputMode="numeric"
                    value={
                      cashRaw ? Number(cashRaw).toLocaleString("id-ID") : ""
                    }
                    onChange={(e) =>
                      setCashRaw(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="0"
                    className="w-full bg-transparent px-2 py-2.5 text-right text-base font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCashRaw(String(total))}
                  className="rounded-lg border border-slate-200 px-3 py-1 text-xs hover:bg-slate-50"
                >
                  Uang pas
                </button>
                {QUICK_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setCashRaw(String(amt))}
                    className="rounded-lg border border-slate-200 px-3 py-1 text-xs hover:bg-slate-50"
                  >
                    {amt.toLocaleString("id-ID")}
                  </button>
                ))}
              </div>

              <div
                className={`flex justify-between rounded-xl px-4 py-3 font-semibold ${
                  cash >= total && cash > 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-50 text-slate-500"
                }`}
              >
                <span>{cash > 0 && change < 0 ? "Kurang" : "Kembalian"}</span>
                <span>{rp(Math.abs(cash > 0 ? change : 0))}</span>
              </div>

              <button
                type="button"
                disabled={cash < total || total === 0}
                onClick={() => finish({ method: "tunai", total, cash, change })}
                className="rounded-xl bg-blue-500 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
              >
                Konfirmasi Pembayaran
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-center text-xs text-slate-500">
                Pelanggan scan QRIS di layar berikutnya.
              </p>
              <button
                type="button"
                onClick={() => setModal("qris")}
                className="rounded-xl bg-blue-500 py-3 font-semibold text-white transition hover:bg-blue-600"
              >
                Tampilkan QRIS
              </button>
            </div>
          )}
        </div>
      </Modal>

      {/* Modal 2: QRIS */}
      <Modal open={modal === "qris"} onClose={close} title="Pembayaran QRIS">
        <div className="flex flex-col items-center gap-4 p-5">
          <p className="text-sm text-slate-500">Total yang harus dibayar</p>
          <p className="text-2xl font-bold text-slate-800">{rp(total)}</p>

          <div className="rounded-2xl border-2 border-dashed border-slate-200 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={QRIS_IMAGE}
              alt="QRIS"
              className="size-56 object-contain"
            />
          </div>

          <div className="grid w-full grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setModal("detail")}
              className="rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 hover:bg-slate-50"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={() => finish({ method: "qris", total })}
              className="rounded-xl bg-emerald-500 py-3 font-semibold text-white hover:bg-emerald-600"
            >
              Sudah Dibayar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
