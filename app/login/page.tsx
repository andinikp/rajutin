"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") })
    });
    const result = await response.json();
    setLoading(false);
    if (!response.ok) return setError(result.error || "Terjadi kesalahan");
    window.location.href = "/dashboard";
  };

  return <main className="relative grid min-h-screen overflow-hidden bg-ivory lg:grid-cols-2">
    <div className="absolute -left-28 -top-24 h-80 w-80 rounded-full bg-mint-100/75" />
    <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-lavender-100/70" />

    <section className="relative z-10 flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-md">
        <div className="mb-9 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-mint-500 text-white shadow-card"><Sparkles className="h-6 w-6" /></div>
          <div><h1 className="text-2xl font-bold text-taupe-900">Rajut.in</h1><p className="text-sm text-taupe-500">Kelola karya, tumbuhkan usaha.</p></div>
        </div>

        <div className="rounded-4xl border border-white bg-white/90 p-6 shadow-soft backdrop-blur sm:p-8">
          <h2 className="text-2xl font-bold text-taupe-900">Masuk ke Rajut.in</h2>
          <p className="mt-2 text-sm leading-6 text-taupe-500">Sistem Informasi Penjualan dan Dashboard BI untuk Bisnis Handmade Crochet.</p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-taupe-700">Email</span><input required type="email" name="email" defaultValue="admin@rajutin.com" className="w-full rounded-xl border border-taupe-200 bg-ivory px-4 py-3 outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100" placeholder="nama@email.com" /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-taupe-700">Kata Sandi</span><span className="relative block"><input required type={showPassword ? "text" : "password"} name="password" defaultValue="admin123" className="w-full rounded-xl border border-taupe-200 bg-ivory px-4 py-3 pr-11 outline-none transition focus:border-mint-500 focus:ring-4 focus:ring-mint-100" placeholder="Masukkan kata sandi" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-taupe-400" aria-label="Tampilkan kata sandi">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></span></label>
            {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
            <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-mint-500 px-4 py-3 font-bold text-white shadow-card transition hover:bg-mint-600 disabled:opacity-60">{loading ? "Memeriksa akun..." : <>Masuk <ArrowRight className="h-4 w-4" /></>}</button>
          </form>
          <div className="mt-5 flex gap-2 rounded-xl bg-sand/55 p-3 text-xs leading-5 text-taupe-600"><LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-mint-700" /><span>Akun contoh: <b>admin@rajutin.com</b> · <b>admin123</b></span></div>
        </div>
      </div>
    </section>

    <section className="relative hidden min-h-screen overflow-hidden bg-taupe-700 lg:block">
      <Image src="/koleksi-rajut-login.png" alt="Koleksi tas, boneka, buket, dan gantungan kunci rajut" fill priority sizes="50vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-taupe-900/75 via-taupe-700/10 to-taupe-900/10" />
      <div className="absolute inset-x-0 top-0 p-12 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-mint-100">Koleksi buatan tangan</p>
        <h2 className="mt-4 max-w-md text-4xl font-bold leading-tight drop-shadow-sm">Karya rajut yang hangat untuk setiap momen.</h2>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-12 text-white">
        <p className="max-w-sm text-sm leading-6 text-white/90">Tas, boneka, buket, dan aksesori dirajut dengan detail—semuanya dikelola lebih rapi lewat Rajut.in.</p>
      </div>
    </section>
  </main>;
}
