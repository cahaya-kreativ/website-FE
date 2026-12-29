import React from "react";

export const Error404 = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-white">
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="text-9xl font-bold text-slate-900">404</div>
        <div className="text-2xl font-semibold tracking-wider text-slate-900">
          HALAMAN TIDAK DITEMUKAN
        </div>
      </div>
      <div className="cursor-pointer rounded-xl border-2 px-3 py-2 text-lg font-semibold text-slate-900 transition-all hover:border-slate-900 hover:bg-slate-900 hover:text-white">
        <a href="/">Kembali ke Homepage</a>
      </div>
    </div>
  );
};
