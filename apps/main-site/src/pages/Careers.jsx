import { useSearchParams } from "react-router-dom";
import { useContent } from "../hooks/useContent.js";
import PageSEO from "../components/shared/PageSEO.jsx";
import { CAREERS_SECTIONS } from "../sections/careers/registry.js";

export default function Careers() {
	const { data, loading, error } = useContent("pages/careers.json", { withLoading: true });
	const [searchParams] = useSearchParams();
	const applied = searchParams.get("applied") === "true";

	if (loading) return null;
	if (error || !data)
		return (
			<div
				style={{
					minHeight: "60vh",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					flexDirection: "column",
					gap: 12,
				}}
			>
				<p style={{ color: "#6b7280", fontSize: 15 }}>Content temporarily unavailable. Please try again later.</p>
			</div>
		);

	return (
		<>
			<PageSEO title="Careers" description={data.hero?.subtitle} path="/careers" />
			{applied && (
				<div
					style={{
						background: "#f0fdf4",
						borderBottom: "1px solid #bbf7d0",
						padding: "14px 24px",
						textAlign: "center",
					}}
				>
					<p style={{ margin: 0, color: "#15803d", fontSize: 14, fontWeight: 600 }}>
						✓ Your application has been submitted! Our HR team will be in touch soon.
					</p>
				</div>
			)}
			{(data.sections ?? []).map((key) => {
				const Section = CAREERS_SECTIONS[key];
				return Section ? <Section key={key} data={data[key]} /> : null;
			})}
		</>
	);
}
