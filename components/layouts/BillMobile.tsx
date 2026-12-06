"use client";

import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

type productItems = {
  id: number;
  name: string | null;
  price: number;
  stock: number;
  image: string;
  qty: number;
};

type Props = {
  items: productItems[];
  setItems: Dispatch<SetStateAction<productItems[]>>;
  onCheckout?: () => void;
};

const rp = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export const BillMobile = ({ items, setItems, onCheckout }: Props) => {
  const [open, setOpen] = useState(false);

  // keranjang kosong (misalnya setelah bayar) -> sheet ikut tertutup
  if (open && items.length === 0) setOpen(false);

  const totalQty = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items],
  );
  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items],
  );

  // kunci scroll halaman + tombol Esc saat sheet terbuka
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const remove = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const changeQty = (id: number, delta: number) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;

    const next = target.qty + delta;
    if (next <= 0) return remove(id);
    if (next > target.stock) return; // jangan melebihi stok

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: next } : i)),
    );
  };

  return (
    <>
      {/* Bar ringkas di bawah layar */}
      {items.length > 0 && !open && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-sky-100 bg-white/95 px-4 pt-3 backdrop-blur lg:hidden"
          style={{
            paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)",
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl bg-sky-500 px-4 py-3 text-white shadow-lg shadow-sky-200 transition active:scale-[0.98]"
          >
            <span className="flex items-center gap-3">
              <span className="relative">
                <ShoppingBag className="size-5" />
                <span className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-sky-600">
                  {totalQty}
                </span>
              </span>
              <span className="text-sm font-semibold">Lihat Pesanan</span>
            </span>
            <span className="text-sm font-bold">{rp(total)}</span>
          </button>
        </div>
      )}

      {/* Sheet fullscreen */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail pesanan"
          className="bbq-sheet fixed inset-0 z-[60] flex flex-col bg-sky-50 lg:hidden"
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 border-b border-sky-100 bg-white px-4 pb-3"
            style={{ paddingTop: "calc(env(safe-area-inset-top) + 0.75rem)" }}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Kembali"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-slate-600 transition hover:bg-sky-50 active:scale-95"
            >
              <ArrowLeft className="size-5" />
            </button>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-800">
                Pesanan Saya
              </h2>
              <p className="text-xs text-slate-400">
                {totalQty} item · BEKU BEKU QU
              </p>
            </div>
          </div>

          {/* Daftar produk */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-sky-100 bg-white p-3 shadow-sm"
                >
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-b from-sky-50 to-white">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.name ?? "Produk"}
                        className="size-full object-contain p-1"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-sky-300">
                        <ShoppingBag className="size-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800">
                          {item.name ?? "Tanpa Nama"}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {rp(item.price)} / item
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label={`Hapus ${item.name ?? "produk"}`}
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500 active:scale-95"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-xl border border-sky-100 bg-sky-50/60">
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, -1)}
                          aria-label="Kurangi"
                          className="inline-flex size-8 items-center justify-center rounded-l-xl text-sky-600 active:bg-sky-100"
                        >
                          <Minus className="size-4" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold text-slate-700">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, 1)}
                          disabled={item.qty >= item.stock}
                          aria-label="Tambah"
                          className="inline-flex size-8 items-center justify-center rounded-r-xl text-sky-600 active:bg-sky-100 disabled:text-slate-300"
                        >
                          <Plus className="size-4" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-sky-600">
                        {rp(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer: total dan tombol */}
          <div
            className="border-t border-sky-100 bg-white px-4 pt-3 shadow-[0_-4px_16px_-8px_rgba(14,165,233,0.25)]"
            style={{
              paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)",
            }}
          >
            <div className="flex justify-between text-xs text-slate-400">
              <span>Jumlah item</span>
              <span>{totalQty}</span>
            </div>
            <div className="mt-1 flex justify-between text-base font-bold text-slate-800">
              <span>Total</span>
              <span>{rp(total)}</span>
            </div>

            <div className="mt-3 grid grid-cols-[auto_1fr] gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-sky-100 px-4 py-3 text-sm font-semibold text-slate-600 active:bg-sky-50"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={onCheckout}
                className="rounded-2xl bg-sky-500 py-3 text-sm font-bold text-white shadow-lg shadow-sky-200 transition active:scale-[0.98]"
              >
                Bayar {rp(total)}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bbq-sheet {
          from { transform: translateY(100%); opacity: .6 }
          to   { transform: translateY(0); opacity: 1 }
        }
        .bbq-sheet { animation: bbq-sheet .28s cubic-bezier(.22,1,.36,1) }
        @media (prefers-reduced-motion: reduce) {
          .bbq-sheet { animation: none }
        }
      `}</style>
    </>
  );
};
