import { useEffect, useRef, useState } from "react";

export default function ApplyModal({ job, onClose }) {
	const overlayRef = useRef(null);
	const fileInputRef = useRef(null);
	const [fileName, setFileName] = useState("");
	const [coverNoteLen, setCoverNoteLen] = useState(0);
	const [fileError, setFileError] = useState("");

	useEffect(() => {
		const onKey = (e) => { if (e.key === "Escape") onClose(); };
		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [onClose]);

	function handleSubmit(e) {
		if (!fileInputRef.current?.files?.length) {
			e.preventDefault();
			setFileError("Please attach your resume before submitting.");
			return;
		}
		setFileError("");
	}

	return (
		<div
			ref={overlayRef}
			onClick={e => { if (e.target === overlayRef.current) onClose(); }}
			style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(11,18,60,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}
		>
			<div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 540, maxHeight: "90vh", display: "flex", flexDirection: "column", position: "relative" }}>

				{/* Fixed header */}
				<div style={{ padding: "20px 28px 16px", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0 }}>
					<div>
						<h2 style={{ color: "#1B2A6B", margin: 0, fontSize: 20, fontWeight: 700 }}>Apply for this position</h2>
						<p style={{ color: "#6b7280", fontSize: 13, margin: "4px 0 0" }}>
							{job.title}{job.location ? ` · ${job.location}` : ""}
						</p>
					</div>
					<button onClick={onClose} aria-label="Close" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#6b7280", lineHeight: 1, marginLeft: 12, flexShrink: 0 }}>✕</button>
				</div>

				{/* Scrollable body */}
				<div style={{ overflowY: "auto", padding: "24px 28px 32px", flex: 1 }}>
					<form
						onSubmit={handleSubmit}
						action="https://formsubmit.co/hr-communication@invendis.com"
						method="POST"
						encType="multipart/form-data"
					>
						<input type="hidden" name="_subject" value={`Job Application: ${job.title}`} />
						<input type="hidden" name="_next" value="https://invendis.co.in/careers?applied=true" />
						<input type="hidden" name="_captcha" value="false" />
						<input type="hidden" name="_template" value="table" />
						<input type="hidden" name="Position" value={job.title} />
						{job.location && <input type="hidden" name="Location" value={job.location} />}
						{job.department && <input type="hidden" name="Department" value={job.department} />}
						<input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

						<div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
							<Field label="Full Name *">
								<input name="Name" required placeholder="Your full name" style={inp} />
							</Field>
							<Field label="Email *">
								<input name="Email" type="email" required placeholder="you@example.com" style={inp} />
							</Field>
							<Field label="Phone *">
								<input name="Phone" required placeholder="+91 XXXXX XXXXX" style={inp} />
							</Field>
							<Field label="Current Company / College">
								<input name="Current Company" placeholder="Where you work or study currently" style={inp} />
							</Field>
							<Field label="Cover Note">
								<textarea
									name="Cover Note"
									maxLength={250}
									onChange={e => setCoverNoteLen(e.target.value.length)}
									placeholder="Briefly tell us why you're a great fit…"
									rows={3}
									style={{ ...inp, resize: "vertical" }}
								/>
								<p style={{ fontSize: 11, margin: "4px 0 0", textAlign: "right", color: coverNoteLen >= 230 ? (coverNoteLen >= 250 ? "#E63946" : "#b45309") : "#9ca3af" }}>
									{coverNoteLen} / 250 characters
								</p>
							</Field>
							<Field label="Resume / CV *">
								<input
									ref={fileInputRef}
									name="Resume"
									type="file"
									accept=".pdf,.doc,.docx"
									style={{ display: "none" }}
									onChange={e => {
										setFileName(e.target.files[0]?.name ?? "");
										setFileError("");
									}}
								/>
								<button
									type="button"
									onClick={() => fileInputRef.current?.click()}
									style={{
										display: "inline-flex", alignItems: "center", gap: 8,
										padding: "9px 16px",
										border: fileError ? "1.5px dashed #E63946" : "1.5px dashed #d1d5db",
										borderRadius: 8, background: "#f9fafb", cursor: "pointer",
										fontSize: 13, color: fileName ? "#111827" : "#6b7280",
										fontWeight: fileName ? 500 : 400, width: "100%",
										boxSizing: "border-box",
									}}
								>
									<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 16, height: 16, flexShrink: 0 }}>
										<path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
									</svg>
									{fileName || "Choose file to upload"}
								</button>
								{fileError && <p style={{ fontSize: 12, color: "#E63946", margin: "4px 0 0" }}>{fileError}</p>}
								<p style={{ fontSize: 11, color: "#9ca3af", margin: "4px 0 0" }}>PDF or Word document, max 5 MB</p>
							</Field>
						</div>

						<button type="submit" style={{ marginTop: 24, width: "100%", background: "#E63946", color: "#fff", border: "none", borderRadius: 50, padding: "12px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
							Submit Application →
						</button>
					</form>
				</div>

			</div>
		</div>
	);
}

function Field({ label, children }) {
	return (
		<div>
			<label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{label}</label>
			{children}
		</div>
	);
}

const inp = {
	width: "100%", padding: "9px 12px", border: "1px solid #d1d5db",
	borderRadius: 8, fontSize: 14, color: "#111827", outline: "none",
	boxSizing: "border-box", fontFamily: "inherit",
};
