const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
function siteImg(path) {
	return path ? BASE + path : path;
}

function CameraIcon({ className }) {
	return (
		<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
			/>
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
			/>
		</svg>
	);
}

function ProductImage({ image, label }) {
	const src = Array.isArray(image) ? image[0] : image;
	if (!src) {
		return (
			<div
				className="flex items-center justify-center rounded-xl bg-brand-light"
				style={{ height: 160, marginBottom: "1rem" }}
			>
				<div className="text-center">
					<CameraIcon className="mx-auto mb-1 h-6 w-6 text-brand-muted/40" />
					<p className="text-xs text-brand-muted/80">{label}</p>
				</div>
			</div>
		);
	}
	return (
		<div
			style={{
				height: 160,
				marginBottom: "1rem",
				borderRadius: "0.75rem",
				overflow: "hidden",
				background: "#f1f5f9",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			<img
				src={siteImg(src)}
				alt={label}
				loading="lazy"
				style={{ width: "100%", height: "100%", objectFit: "contain", padding: "0.5rem" }}
			/>
		</div>
	);
}

export default function HardwarePortfolioSection({ data }) {
	const { eyebrow, title, subtitle, items = [] } = data ?? {};

	return (
		<section id="hardware" className="bg-brand-light px-4 py-20 sm:px-8">
			<div className="mx-auto max-w-screen-2xl">
				<div className="mb-12 text-center">
					<p className="mb-3 text-[10px] font-semibold tracking-widest text-brand-red uppercase">{eyebrow}</p>
					<h2 className="font-heading text-3xl font-bold text-brand-text sm:text-4xl">{title}</h2>
					<p className="mx-auto mt-4 max-w-2xl text-brand-muted">{subtitle}</p>
				</div>

				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{items.map((item) => (
						<div
							key={item.key}
							className="rounded-2xl border border-t-4 border-black/5 border-t-transparent bg-white transition-all hover:border-t-brand-red hover:shadow-md"
							style={{ padding: "1.5rem" }}
						>
							<ProductImage image={item.image} label={item.name} />
							<h3 className="font-heading text-base font-bold text-brand-text">{item.name}</h3>
							<p className="mt-2 text-sm leading-relaxed text-brand-muted">{item.description}</p>
							{item.tags?.length > 0 && (
								<div className="mt-4 flex flex-wrap gap-2">
									{item.tags.map((tag) => (
										<span
											key={tag}
											className="rounded-full px-3 py-1 text-xs font-medium text-white"
											style={{ background: "#1B2A6B" }}
										>
											{tag}
										</span>
									))}
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
