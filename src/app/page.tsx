export default function Home() {
  return (
    // CONTAINER UTAMA:
    // flex-1: Mengisi sisa ruang di bawah navbar
    // overflow-y-auto: Mengaktifkan scroll di area ini saja
    // snap-y snap-mandatory: Mengaktifkan efek "magnet" vertikal
    // scroll-smooth: Membuat animasi scroll halus
    <div className="flex-1 overflow-y-auto snap-y snap-mandatory scroll-smooth bg-zinc-50 dark:bg-black text-black dark:text-white">
      
      {/* === SECTION 1: HERO === */}
      {/* snap-start: Titik berhenti scroll */}
      {/* h-screen: Memaksa tinggi section sama dengan tinggi layar */}
      <section className="h-screen snap-start flex flex-col items-center justify-center p-24 bg-white">
        <h1 className="text-6xl font-bold mb-4">RS Tadjuddin Chalid</h1>
        <p className="text-xl text-gray-600">Melayani dengan Hati, Mengabdi untuk Negeri.</p>
        <div className="mt-8 animate-bounce">
          ↓ Scroll ke bawah
        </div>
      </section>

      {/* === SECTION 2: LAYANAN === */}
      <section className="h-screen snap-start flex flex-col items-center justify-center p-24 bg-teal-50">
        <h2 className="text-4xl font-bold mb-8">Layanan Unggulan Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-bold">Mata</h3>
            <p className="mt-2 text-gray-600">Peralatan canggih untuk kesehatan mata Anda.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-bold">Rehabilitasi Medik</h3>
            <p className="mt-2 text-gray-600">Pemulihan optimal dengan terapis ahli.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-bold">Bedah Vaskular</h3>
            <p className="mt-2 text-gray-600">Penanganan presisi untuk pembuluh darah.</p>
          </div>
        </div>
      </section>

      {/* === SECTION 3: BERITA / ARTIKEL === */}
      <section className="h-screen snap-start flex flex-col items-center justify-center p-24 bg-white">
        <h2 className="text-4xl font-bold mb-4">Berita Terbaru</h2>
        <p className="text-lg text-gray-600">Ikuti perkembangan terkini dari kami.</p>
      </section>

      {/* === SECTION 4: FOOTER === */}
      {/* Footer juga bisa dijadikan snap section terakhir */}
      <section className="h-screen snap-start flex flex-col items-center justify-center bg-teal-900 text-white">
        <h2 className="text-2xl font-bold">Kontak Kami</h2>
        <p className="mt-4">Jl. Paccerakkang No.67, Makassar</p>
        <p>085399265641</p>
      </section>

    </div>
  );
}