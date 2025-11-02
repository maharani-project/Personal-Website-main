export default function Contact() {
	return (
		<section id="contact" className="space-y-6">
			<h3 className="text-sm uppercase tracking-wider font-medium text-zinc-500 dark:text-zinc-300">
				Contact
			</h3>
			<p className="text-zinc-800 dark:text-zinc-200">
				Jangan ragu untuk menghubungi Maharani jika ingin berkolaborasi dalam proyek pengembangan aplikasi, 
				berbagi pengetahuan seputar teknologi, atau sekadar berdiskusi mengenai dunia pemrograman 
				dan inovasi digital.
			</p>

			<div className="flex gap-x-6 mt-6 flex-col md:flex-row gap-y-2">
				<span className="text-zinc-500 dark:text-zinc-300">
					📧 maharaniputri954@gmail.com
				</span>

				<a
					href="https://github.com/maharaniputri"
					target="_blank"
					rel="noopener noreferrer"
					className="text-zinc-500 dark:text-zinc-300 flex items-center gap-x-2.5"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="19"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="lucide lucide-github"
					>
						<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.76c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 21.13V25" />
					</svg>
					GitHub
				</a>
			</div>
		</section>
	);
}
