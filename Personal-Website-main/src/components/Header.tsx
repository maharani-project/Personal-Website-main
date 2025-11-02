import Image from "next/image";

export default function Header() {
  return (
    <header className=" flex gap-x-8 flex-col md:flex-row">
    <Image
      className="w-[120px] h-[120px] rounded-full object-cover"
      src="/maharani.jpg"
      alt="Maharani Putri"
      width={120}
      height={120}
    />
      <div>
        <h1 className="text-3xl font-medium text-zinc-900 dark:text-zinc-50 mb-1.5">
          Maharani Putri
        </h1>
        <h2 className="text-lg font-light text-zinc-500 dark:text-zinc-300">
          Mahasiswa Teknik Informatika di Sekolah Tinggi Teknologi Bontang
        </h2>
        <div className="flex gap-x-6 mt-6 flex-col md:flex-row gap-y-2">
          <span className="text-zinc-500 dark:text-zinc-300">
            Sekolah Tinggi Teknologi Bontang (STITEK Bontang)
          </span>
        </div>
      </div>
    </header>
  );
}
