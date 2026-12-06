"use client";

import * as React from "react";
import { Switch } from "@base-ui/react/switch";
import { ImagePlus, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMutateProduct } from "@/service/tanstackQuery/useMutateProduct";
import { useFormikCreateProduct } from "@/service/useFormikCreateProduct";
import { useGetCategory } from "@/service/tanstackQuery/useGetCategory";
import { LoadingBekuBeku } from "../ui/LoadingBekuBeku";

export interface ProductCategoryOption {
  id: number;
  name: string;
}

interface CreateProductModalProps {
  categories?: ProductCategoryOption[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
  triggerClassName?: string;
}

type CategoryResponse = {
  id: number;
  name: string;
};

export const CreateProductModal = ({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  hideTrigger = false,
  triggerClassName,
}: CreateProductModalProps) => {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const { data: category, isPending: loadingCategory } = useGetCategory();

  console.log(category);

  const { mutate, isPending } = useMutateProduct();

  const clearPreview = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    controlledOnOpenChange?.(nextOpen);

    if (!nextOpen) {
      formik.resetForm();
      clearPreview();
    }
  };

  const formik = useFormikCreateProduct({
    mutate,
    onSuccess: () => handleOpenChange(false),
  });

  React.useEffect(() => {
    if (!previewUrl) return;
    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0] ?? null;
    formik.setFieldValue("image", file, true);
    formik.setFieldTouched("image", true, false);
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const handleRemoveImage = () => {
    formik.setFieldValue("image", null, true);
    formik.setFieldTouched("image", true, false);
    clearPreview();
  };

  const formattedPricePreview = React.useMemo(() => {
    const raw = String(formik.values.price).trim();
    if (!raw) return null;
    const num = Number(raw);
    if (!Number.isInteger(num) || num < 0) return null;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  }, [formik.values.price]);

  if (loadingCategory) {
    return <LoadingBekuBeku show={true} text="Memuat kategori..." />;
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {!hideTrigger && (
        <DialogTrigger
          render={
            <Button
              variant="outline"
              className={cn(
                "bg-lime-500 py-3 px-3 text-white hover:bg-lime-600 hover:text-white",
                triggerClassName,
              )}
            />
          }>
          <Plus className="size-4" />
          Tambah Produk
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Produk Baru</DialogTitle>
          <DialogDescription>
            Lengkapi detail produk untuk ditambahkan ke daftar kasir.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          {/* name: String? */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="product-name" className="text-sm font-medium">
              Nama Produk <span className="text-destructive">*</span>
            </label>
            <Input
              id="product-name"
              name="name"
              placeholder="Contoh: Nugget Ayam 500g"
              value={formik.values.name}
              aria-invalid={Boolean(formik.touched.name && formik.errors.name)}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-xs text-destructive">{formik.errors.name}</p>
            )}
          </div>

          {/* price: Int & stock: Int */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="product-price" className="text-sm font-medium">
                  Harga <span className="text-destructive">*</span>
                </label>
                {formattedPricePreview && (
                  <span className="text-xs text-muted-foreground">
                    {formattedPricePreview}
                  </span>
                )}
              </div>
              <Input
                id="product-price"
                name="price"
                type="number"
                min={0}
                step={1}
                placeholder="25000"
                value={formik.values.price}
                aria-invalid={Boolean(
                  formik.touched.price && formik.errors.price,
                )}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.price && formik.errors.price && (
                <span className="text-xs text-destructive">
                  {formik.errors.price}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="product-stock" className="text-sm font-medium">
                Stok <span className="text-destructive">*</span>
              </label>
              <Input
                id="product-stock"
                name="stock"
                type="number"
                min={0}
                step={1}
                placeholder="10"
                value={formik.values.stock}
                aria-invalid={Boolean(
                  formik.touched.stock && formik.errors.stock,
                )}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.stock && formik.errors.stock && (
                <span className="text-xs text-destructive">
                  {formik.errors.stock}
                </span>
              )}
            </div>
          </div>

          {/* categoryId: Int? */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="product-category" className="text-sm font-medium">
              Kategori
            </label>
            <select
              id="product-category"
              name="categoryId"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50">
              <option value="">Tanpa kategori</option>
              {category.data.map((cat: CategoryResponse) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {formik.touched.categoryId && formik.errors.categoryId && (
              <span className="text-xs text-destructive">
                {formik.errors.categoryId}
              </span>
            )}
          </div>

          {/* image: File + Preview */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="product-image" className="text-sm font-medium">
              Gambar Produk <span className="text-destructive">*</span>
            </label>

            <input
              ref={fileInputRef}
              id="product-image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />

            {previewUrl && formik.values.image ? (
              <div className="relative overflow-hidden rounded-lg border border-border bg-muted/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt={formik.values.name?.trim() || "Preview gambar produk"}
                  className="h-44 w-full object-contain bg-muted/30"
                />
                <div className="flex items-center justify-between gap-2 border-t border-border bg-background/90 px-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">
                      {formik.values.image.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {(formik.values.image.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => fileInputRef.current?.click()}>
                      <Upload className="size-3" />
                      Ganti
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-xs"
                      aria-label="Hapus gambar"
                      onClick={handleRemoveImage}>
                      <Trash2 className="size-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "flex h-36 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-muted/20 px-4 text-center transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  formik.touched.image &&
                    formik.errors.image &&
                    "border-destructive bg-destructive/5",
                )}>
                <div className="flex size-10 items-center justify-center rounded-full bg-muted">
                  <ImagePlus className="size-5 text-muted-foreground" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">
                    Klik untuk pilih gambar
                  </span>
                  <span className="text-xs text-muted-foreground">
                    PNG, JPG, WEBP (maks. 4MB)
                  </span>
                </div>
              </button>
            )}

            {formik.touched.image && formik.errors.image && (
              <span className="text-xs text-destructive">
                {formik.errors.image}
              </span>
            )}
          </div>

          {/* isActive: Boolean */}
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
            <div className="flex flex-col">
              <label htmlFor="product-active" className="text-sm font-medium">
                Status Aktif
              </label>
              <span className="text-xs text-muted-foreground">
                Tampilkan produk ini di halaman kasir
              </span>
            </div>
            <Switch.Root
              id="product-active"
              name="isActive"
              checked={formik.values.isActive}
              onCheckedChange={(checked) =>
                formik.setFieldValue("isActive", checked)
              }
              onBlur={() => formik.setFieldTouched("isActive", true)}
              className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[checked]:bg-lime-500">
              <Switch.Thumb className="pointer-events-none block size-5 rounded-full bg-white shadow-sm transition-transform data-[checked]:translate-x-5" />
            </Switch.Root>
          </div>

          <DialogFooter className="pt-2">
            <DialogClose
              render={
                <Button type="button" variant="outline" disabled={isPending} />
              }>
              Batal
            </DialogClose>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-lime-500 text-white hover:bg-lime-600">
              {isPending && <Loader2 className="size-4 animate-spin" />}
              {isPending ? "Menyimpan..." : "Simpan Produk"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
