import React, { useState } from 'react';

export default function AbsenKarangTaruna() {
  const [kehadiran, setKehadiran] = useState('Hadir');

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4 font-sans selection:bg-[#f8b500] selection:text-black">
      {/* Container Utama dengan Efek Glassmorphism Gelap */}
      <div className="relative w-full max-w-lg bg-[#1e293b]/70 backdrop-blur-xl p-10 md:p-12 rounded-[2.5rem] shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden">
        
        {/* Dekorasi Cahaya di Latar Belakang Form */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl"></div>

        {/* Header Title */}
        <div className="relative text-center mb-10">
          <span className="text-xs font-bold tracking-[0.4em] text-emerald-400 uppercase block mb-2">
            Presensi Digital
          </span>
          <h2 className="text-4xl font-black tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-b from-[#fceabb] via-[#f8b500] to-[#bb9b49]"
              style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.6))' }}>
            KARANG TARUNA
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-[#f8b500] to-transparent mx-auto mt-3"></div>
        </div>

        <form className="relative space-y-6" onSubmit={(e) => e.preventDefault()}>
          
          {/* Input Nama Lengkap */}
          <div className="group">
            <label className="block text-xs font-bold text-[#f8b500] mb-2 ml-2 tracking-widest uppercase opacity-90">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Masukkan nama sesuai KTP"
              className="w-full px-5 py-4 bg-[#0f172a]/90 border-2 border-[#334155] rounded-xl text-white outline-none 
                         shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] focus:border-[#f8b500] transition-all duration-300 placeholder:text-slate-600"
            />
          </div>

          {/* Input Nomor Anggota / NIK */}
          <div className="group">
            <label className="block text-xs font-bold text-[#f8b500] mb-2 ml-2 tracking-widest uppercase opacity-90">
              No. Anggota / NIK
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: KT-32750xxxxxxxx"
              className="w-full px-5 py-4 bg-[#0f172a]/90 border-2 border-[#334155] rounded-xl text-white outline-none 
                         shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] focus:border-[#f8b500] transition-all duration-300 placeholder:text-slate-600"
            />
          </div>

          {/* Pilihan Status Kehadiran (3D Radio-like Buttons) */}
          <div>
            <label className="block text-xs font-bold text-[#f8b500] mb-3 ml-2 tracking-widest uppercase opacity-90">
              Status Kehadiran
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Hadir', 'Izin', 'Sakit'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setKehadiran(status)}
                  className={`py-3 rounded-xl font-bold uppercase tracking-wider text-sm transition-all duration-200 shadow-md
                    ${kehadiran === status 
                      ? 'bg-gradient-to-b from-[#f8b500] to-[#c99200] text-black shadow-[0_4px_15px_rgba(248,181,0,0.3)] scale-[1.02]' 
                      : 'bg-[#0f172a]/60 border-2 border-[#334155] text-slate-400 hover:text-white hover:border-slate-500'}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Kondisional Input jika Izin/Sakit */}
          {kehadiran !== 'Hadir' && (
            <div className="group animate-fadeIn">
              <label className="block text-xs font-bold text-emerald-400 mb-2 ml-2 tracking-widest uppercase opacity-90">
                Alasan / Keterangan
              </label>
              <textarea
                rows="2"
                required
                placeholder={`Berikan alasan mengapa ${kehadiran.toLowerCase()}...`}
                className="w-full px-5 py-3 bg-[#0f172a]/90 border-2 border-[#334155] rounded-xl text-white outline-none 
                           shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] focus:border-emerald-400 transition-all duration-300 placeholder:text-slate-600 resize-none"
              ></textarea>
            </div>
          )}

          {/* Tombol Kirim Kehadiran */}
          <button
            type="submit"
            className="group relative w-full py-4 mt-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold rounded-xl
                       shadow-[0_10px_25px_rgba(16,185,129,0.3),inset_0_-4px_0_rgba(0,0,0,0.2)] 
                       hover:shadow-[0_15px_30px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-200 overflow-hidden"
          >
            <span className="relative z-10 text-lg uppercase tracking-[0.2em]">Kirim Presensi</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </form>

        {/* Footer info */}
        <div className="relative mt-8 text-center text-slate-500 text-[10px] uppercase tracking-widest">
          Muda Bhirawa Praja Bhakti
        </div>
      </div>
    </div>
  );
}        