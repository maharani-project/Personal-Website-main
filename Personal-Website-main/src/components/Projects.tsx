import Image from 'next/image';

export default function Projects() {
	return (
		<section id="projects" className="space-y-6">
			<h3 className="text-sm uppercase tracking-wide font-medium text-zinc-500 dark:text-zinc-300">
				projects
			</h3>

			{/* === Project 1: MbetaRO Fashion === */}
			<div className="flex flex-col md:flex-row gap-x-6 gap-y-2">
				<Image
					alt="MbetaRO Fashion Project"
					src="/mbetaroproject.jpg"
					className="w-full md:w-80 h-auto rounded-3xl object-contain"
					width={800}
					height={500}
				/>

				<div className="w-full">
					<h4 className="font-medium text-zinc-800 dark:text-zinc-100 mb-2">
						MbetaRO Fashion — Aplikasi Berbasis Web
					</h4>
					<p className="text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed">
						MbetaRO Fashion adalah aplikasi berbasis web yang dirancang untuk mengelola toko fashion online.
						Aplikasi ini dibuat menggunakan PHP Native, MySQL, HTML, CSS (Bootstrap), dan JavaScript.
						Memiliki fitur login admin,kasir, dan pengguna, manajemen produk, transaksi penjualan, dan laporan data toko.
						Proyek ini dikembangkan untuk memenuhi tugas akhir mata kuliah Pemrograman Berbasis Web.
					</p>
					<div className="flex items-center gap-x-2.5 mt-2">
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							Web App
						</span>
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							Fashion
						</span>
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							PHP & MySQL
						</span>
					</div>
				</div>
			</div>

			{/* === Project 2: Penny Wise === */}
			<div className="flex flex-col md:flex-row gap-x-6 gap-y-2">
				<Image
					alt="Penny Wise Project"
					src="/pennywiseproject.jpg"
					className="w-full md:w-80 h-auto rounded-3xl object-contain"
					width={800}
					height={500}
				/>

				<div className="w-full">
					<h4 className="font-medium text-zinc-800 dark:text-zinc-100 mb-2">
						Penny Wise — Desain Aplikasi Manajemen Keuangan Mahasiswa
					</h4>
					<p className="text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed">
						Penny Wise adalah proyek desain UI/UX yang dibuat menggunakan Figma.
						Aplikasi ini dirancang untuk membantu mahasiswa dalam mengelola keuangannya, 
						seperti mencatat pengeluaran, pemasukan, dan menampilkan grafik keuangan secara interaktif. 
						Desain menggunakan kombinasi warna lembut untuk memberikan kesan modern, bersih, dan mudah digunakan.
					</p>
					<div className="flex items-center gap-x-2.5 mt-2">
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							UI/UX Design
						</span>
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							Figma
						</span>
						<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
							Money Management
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}
