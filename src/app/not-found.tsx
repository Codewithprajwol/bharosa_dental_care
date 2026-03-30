import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
	return (
		<section
			className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 py-16"
			style={{
				background:
					"linear-gradient(135deg, #1a0533 0%, #1e1145 40%, #0c1445 100%)",
			}}
		>
			{/* Animated gradient orbs */}
			<div className="absolute inset-0 pointer-events-none overflow-hidden">
				<div
					className="absolute top-1/4 left-1/2 h-[600px] w-[600px] rounded-full animate-pulse"
					style={{
						transform: "translateX(-50%)",
						background: "rgba(147, 51, 234, 0.2)",
						filter: "blur(120px)",
					}}
				/>
				<div
					className="absolute rounded-full animate-pulse"
					style={{
						bottom: "-80px",
						left: "-80px",
						width: "400px",
						height: "400px",
						background: "rgba(37, 99, 235, 0.2)",
						filter: "blur(100px)",
						animationDelay: "1s",
					}}
				/>
				<div
					className="absolute rounded-full animate-pulse"
					style={{
						top: "-80px",
						right: "-80px",
						width: "350px",
						height: "350px",
						background: "rgba(99, 102, 241, 0.15)",
						filter: "blur(80px)",
						animationDelay: "2s",
					}}
				/>
			</div>

			{/* Subtle grid overlay */}
			<div
				className="absolute inset-0"
				style={{
					opacity: 0.03,
					backgroundImage:
						"linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
					backgroundSize: "60px 60px",
				}}
			/>

			<div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
				{/* Top row: 404 + Image side by side */}
				<div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-0">
					{/* Giant 404 text */}
					<h1
						className="select-none font-black leading-none tracking-tighter"
						style={{
							fontSize: "clamp(100px, 14vw, 200px)",
							background:
								"linear-gradient(to bottom, #c084fc, #60a5fa, #2563eb)",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
							backgroundClip: "text",
							filter: "drop-shadow(0 0 80px rgba(139,92,246,0.3))",
							flexShrink: 0,
						}}
					>
						404
					</h1>

					{/* Illustration next to 404 */}
					<div style={{ maxWidth: "320px", flexShrink: 0 }}>
						<Image
							src="/not-found.jpg"
							alt="Page not found – doctor looking at error alerts"
							width={864}
							height={576}
							priority
							className="h-auto w-full rounded-2xl object-contain"
							style={{
								filter:
									"drop-shadow(0 20px 60px rgba(139,92,246,0.25))",
							}}
						/>
					</div>
				</div>

				{/* Copy */}
				<h2
					className="font-bold"
					style={{
						marginTop: "24px",
						fontSize: "clamp(1.5rem, 3vw, 2rem)",
						color: "#ffffff",
					}}
				>
					Oops! Page Not Found
				</h2>
				<p
					style={{
						marginTop: "12px",
						maxWidth: "28rem",
						fontSize: "1rem",
						lineHeight: 1.7,
						color: "rgba(203, 213, 225, 0.8)",
					}}
				>
					The page you&apos;re looking for doesn&apos;t exist or has been
					moved. Let&apos;s get you back on track.
				</p>

				{/* CTA */}
				<Link
					href="/"
					className="group"
					style={{
						marginTop: "32px",
						display: "inline-flex",
						alignItems: "center",
						gap: "8px",
						borderRadius: "9999px",
						background: "linear-gradient(to right, #9333ea, #2563eb)",
						padding: "14px 32px",
						fontSize: "0.875rem",
						fontWeight: 600,
						color: "#ffffff",
						boxShadow: "0 10px 25px -5px rgba(147, 51, 234, 0.25)",
						transition: "all 0.3s ease",
						textDecoration: "none",
					}}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						strokeWidth={2}
						className="transition-transform duration-300 group-hover:-translate-x-1"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							d="M10 19l-7-7m0 0l7-7m-7 7h18"
						/>
					</svg>
					Back to Home
				</Link>
			</div>
		</section>
	);
}
