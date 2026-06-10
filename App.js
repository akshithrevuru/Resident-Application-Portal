import React, { useState } from "react";

const INITIAL_APPS = [
  {
    id: "RC2024001",
    name: "Ramesh Kumar",
    address: "12, MG Road, Hyderabad",
    phone: "9876543210",
    status: "approved",
    date: "2024-05-10",
    doc: "Electricity Bill",
  },
  {
    id: "RC2024002",
    name: "Priya Sharma",
    address: "45, Jubilee Hills, Hyderabad",
    phone: "9123456780",
    status: "pending",
    date: "2024-06-01",
    doc: "Aadhaar Card",
  },
  {
    id: "RC2024003",
    name: "Anil Verma",
    address: "8, Banjara Hills, Hyderabad",
    phone: "9988776655",
    status: "rejected",
    date: "2024-06-03",
    doc: "Utility Bill",
  },
];

const statusColor = {
  pending: "#f59e0b",
  approved: "#10b981",
  rejected: "#ef4444",
};

const statusBg = {
  pending: "#fef3c7",
  approved: "#d1fae5",
  rejected: "#fee2e2",
};

export default function App() {
  const [page, setPage] = useState("home");
  const [apps, setApps] = useState(INITIAL_APPS);
  const [form, setForm] = useState({ name: "", phone: "", address: "", doc: "", file: null });
  const [trackId, setTrackId] = useState("");
  const [trackResult, setTrackResult] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [notification, setNotification] = useState("");

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address || !form.doc) {
      notify("Please fill all required fields");
      return;
    }
    const newApp = {
      id: "RC2024" + String(apps.length + 4).padStart(3, "0"),
      name: form.name,
      address: form.address,
      phone: form.phone,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
      doc: form.doc,
    };
    setApps([...apps, newApp]);
    setSubmitted(newApp.id);
    setForm({ name: "", phone: "", address: "", doc: "", file: null });
    notify("Application submitted! ID: " + newApp.id);
  };

  const handleTrack = () => {
    const found = apps.find(
      (a) => a.id.toLowerCase() === trackId.toLowerCase()
    );
    setTrackResult(found || "not_found");
  };

  const handleAdminAction = (id, action) => {
    setApps(apps.map((a) => (a.id === id ? { ...a, status: action } : a)));
    notify("Application " + action);
  };

  const generateCert = (app) => {
    const w = window.open("", "_blank");
    w.document.write(`
      <html>
        <body style="font-family:Georgia,serif;padding:60px;max-width:640px;margin:auto;">
          <div style="border:4px double #1a3a6b;padding:40px;">
            <h1 style="text-align:center;color:#1a3a6b;letter-spacing:2px;">RESIDENCE CERTIFICATE</h1>
            <p style="text-align:center;color:#555;margin-bottom:30px;">Government of Telangana</p>
            <hr style="border-color:#1a3a6b;margin-bottom:24px;"/>
            <p style="font-size:16px;line-height:2;">
              This is to certify that <strong>${app.name}</strong> (Phone: ${app.phone})
              is a bonafide resident of the following address:
            </p>
            <p style="font-size:16px;font-weight:bold;margin:16px 0;padding:12px;background:#f0f4f8;border-left:4px solid #1a3a6b;">
              ${app.address}
            </p>
            <p style="font-size:14px;color:#555;">Application ID: <strong>${app.id}</strong></p>
            <p style="font-size:14px;color:#555;">Document Verified: <strong>${app.doc}</strong></p>
            <p style="font-size:14px;color:#555;">Date of Issue: <strong>${new Date().toLocaleDateString("en-IN")}</strong></p>
            <br/><br/>
            <div style="display:flex;justify-content:space-between;margin-top:40px;">
              <div style="text-align:center;">
                <p>______________________</p>
                <p style="font-size:13px;color:#555;">Applicant Signature</p>
              </div>
              <div style="text-align:center;">
                <p>______________________</p>
                <p style="font-size:13px;color:#555;">Authorized Signatory</p>
                <p style="font-size:12px;color:#888;">Revenue Department</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);
    w.document.close();
    w.print();
  };

  const navTo = (p) => {
    setPage(p);
    setSubmitted(false);
    setTrackResult(null);
    setTrackId("");
  };

  const S = {
    nav: {
      background: "#1a3a6b",
      color: "#fff",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 56,
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    },
    navBtn: (active) => ({
      background: active ? "rgba(255,255,255,0.2)" : "transparent",
      color: "#fff",
      border: "none",
      padding: "8px 16px",
      borderRadius: 6,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: active ? 600 : 400,
    }),
    main: { maxWidth: 960, margin: "0 auto", padding: "32px 16px" },
    card: {
      background: "#fff",
      borderRadius: 12,
      padding: 24,
      marginBottom: 20,
      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    },
    label: {
      display: "block",
      fontSize: 13,
      color: "#555",
      marginBottom: 4,
      fontWeight: 500,
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      borderRadius: 8,
      border: "1.5px solid #d1d5db",
      fontSize: 14,
      outline: "none",
    },
    btn: {
      background: "#1a3a6b",
      color: "#fff",
      border: "none",
      padding: "10px 22px",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 500,
    },
    btnGray: {
      background: "#e5e7eb",
      color: "#333",
      border: "none",
      padding: "8px 16px",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 13,
    },
    btnGreen: {
      background: "#10b981",
      color: "#fff",
      border: "none",
      padding: "6px 12px",
      borderRadius: 6,
      cursor: "pointer",
      fontSize: 12,
    },
    btnRed: {
      background: "#ef4444",
      color: "#fff",
      border: "none",
      padding: "6px 12px",
      borderRadius: 6,
      cursor: "pointer",
      fontSize: 12,
    },
    badge: (s) => ({
      background: statusBg[s],
      color: statusColor[s],
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 600,
    }),
    grid2: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: 16,
      marginBottom: 24,
    },
    notif: {
      position: "fixed",
      top: 16,
      right: 16,
      background: "#1a3a6b",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: 8,
      fontSize: 14,
      zIndex: 999,
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    },
    th: {
      padding: "10px 12px",
      textAlign: "left",
      fontWeight: 600,
      color: "#333",
      background: "#f3f4f6",
    },
    td: { padding: "10px 12px", borderTop: "1px solid #e5e7eb" },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>
      {/* Notification */}
      {notification && <div style={S.notif}>{notification}</div>}

      {/* Navbar */}
      <nav style={S.nav}>
        <span style={{ fontSize: 22, marginRight: 4 }}>🏛️</span>
        <span style={{ fontWeight: 700, fontSize: 16, marginRight: 20 }}>
          Residence Portal
        </span>
        {["home", "apply", "track", "admin"].map((p) => (
          <button key={p} style={S.navBtn(page === p)} onClick={() => navTo(p)}>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </nav>

      <div style={S.main}>

        {/* ── HOME ── */}
        {page === "home" && (
          <>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ color: "#1a3a6b", fontSize: 26, marginBottom: 8 }}>
                Welcome to the Residence Certificate Portal
              </h2>
              <p style={{ color: "#555", fontSize: 15 }}>
                Apply online for your domicile certificate — no office visits required.
              </p>
            </div>

            <div style={S.grid2}>
              {[
                ["📋", "Apply Online", "Submit your application with required documents from anywhere."],
                ["🔍", "Track Status", "Check real-time status of your application using your ID."],
                ["📄", "Digital Certificate", "Download your approved certificate as a printable PDF."],
                ["🛡️", "Secure & Fast", "Verified by government officials with full transparency."],
              ].map(([icon, title, desc]) => (
                <div key={title} style={S.card}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{icon}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>

            <div style={S.card}>
              <h4 style={{ marginBottom: 12, color: "#333" }}>How It Works</h4>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {["1. Register & Fill Form", "2. Upload Documents", "3. Admin Verification", "4. Download Certificate"].map(
                  (step, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#f0f4f8",
                        borderRadius: 8,
                        padding: "10px 16px",
                        fontSize: 13,
                        fontWeight: 500,
                        color: "#1a3a6b",
                      }}
                    >
                      {step}
                    </div>
                  )
                )}
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button style={S.btn} onClick={() => navTo("apply")}>
                Apply Now →
              </button>
              <button style={S.btnGray} onClick={() => navTo("track")}>
                Track Application
              </button>
            </div>
          </>
        )}

        {/* ── APPLY ── */}
        {page === "apply" && (
          <div style={S.card}>
            <h3 style={{ color: "#1a3a6b", marginTop: 0, marginBottom: 20 }}>
              📋 Residence Certificate Application Form
            </h3>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ color: "#10b981", marginBottom: 8 }}>Application Submitted Successfully!</h3>
                <p style={{ marginBottom: 6 }}>
                  Your Application ID:{" "}
                  <strong style={{ color: "#1a3a6b", fontSize: 18 }}>{submitted}</strong>
                </p>
                <p style={{ color: "#666", fontSize: 14, marginBottom: 24 }}>
                  Save this ID to track your application status.
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                  <button
                    style={S.btn}
                    onClick={() => { setPage("track"); setTrackId(submitted); }}
                  >
                    Track My Application →
                  </button>
                  <button style={S.btnGray} onClick={() => setSubmitted(false)}>
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  {[
                    ["Full Name *", "name", "text", "e.g. Ramesh Kumar"],
                    ["Phone Number *", "phone", "tel", "10-digit mobile number"],
                    ["Residential Address *", "address", "text", "Full address with city"],
                    ["Document Type *", "doc", "text", "e.g. Aadhaar Card / Electricity Bill"],
                  ].map(([label, key, type, ph]) => (
                    <div key={key}>
                      <label style={S.label}>{label}</label>
                      <input
                        style={S.input}
                        type={type}
                        placeholder={ph}
                        value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={S.label}>Upload Document (PDF / JPG / PNG)</label>
                  <input
                    style={{ ...S.input, padding: "8px 12px", color: "#555" }}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                  />
                  {form.file && (
                    <p style={{ fontSize: 12, color: "#10b981", marginTop: 4 }}>
                      ✓ {form.file.name} selected
                    </p>
                  )}
                </div>

                <button style={S.btn} onClick={handleSubmit}>
                  Submit Application
                </button>
              </>
            )}
          </div>
        )}

        {/* ── TRACK ── */}
        {page === "track" && (
          <div style={S.card}>
            <h3 style={{ color: "#1a3a6b", marginTop: 0, marginBottom: 20 }}>
              🔍 Track Your Application
            </h3>

            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              <input
                style={{ ...S.input, flex: 1 }}
                placeholder="Enter Application ID (e.g. RC2024001)"
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              />
              <button style={S.btn} onClick={handleTrack}>
                Track
              </button>
            </div>

            {trackResult === "not_found" && (
              <div
                style={{
                  background: "#fee2e2",
                  padding: 16,
                  borderRadius: 8,
                  color: "#991b1b",
                  fontSize: 14,
                }}
              >
                ❌ No application found with that ID. Please check and try again.
              </div>
            )}

            {trackResult && trackResult !== "not_found" && (
              <div
                style={{
                  border: "1.5px solid #d1d5db",
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>{trackResult.name}</div>
                    <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>
                      {trackResult.id} · Applied on {trackResult.date}
                    </div>
                  </div>
                  <span style={S.badge(trackResult.status)}>
                    {trackResult.status.toUpperCase()}
                  </span>
                </div>

                <div style={{ fontSize: 14, color: "#444", marginBottom: 8 }}>
                  📍 <strong>Address:</strong> {trackResult.address}
                </div>
                <div style={{ fontSize: 14, color: "#444", marginBottom: 6 }}>
                  📞 <strong>Phone:</strong> {trackResult.phone}
                </div>
                <div style={{ fontSize: 14, color: "#444", marginBottom: 16 }}>
                  📄 <strong>Document:</strong> {trackResult.doc}
                </div>

                {trackResult.status === "pending" && (
                  <div
                    style={{
                      background: "#fef3c7",
                      padding: 14,
                      borderRadius: 8,
                      fontSize: 14,
                      color: "#92400e",
                    }}
                  >
                    ⏳ Your application is under review by the admin. You will be notified once processed.
                  </div>
                )}
                {trackResult.status === "approved" && (
                  <>
                    <div
                      style={{
                        background: "#d1fae5",
                        padding: 14,
                        borderRadius: 8,
                        fontSize: 14,
                        color: "#065f46",
                        marginBottom: 14,
                      }}
                    >
                      ✅ Your application has been approved! You can now download your certificate.
                    </div>
                    <button style={S.btn} onClick={() => generateCert(trackResult)}>
                      📥 Download Certificate (Print)
                    </button>
                  </>
                )}
                {trackResult.status === "rejected" && (
                  <div
                    style={{
                      background: "#fee2e2",
                      padding: 14,
                      borderRadius: 8,
                      fontSize: 14,
                      color: "#991b1b",
                    }}
                  >
                    ❌ Your application was rejected. Please reapply with correct and valid documents.
                  </div>
                )}
              </div>
            )}

            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid #e5e7eb" }}>
              <p style={{ fontSize: 13, color: "#888", marginBottom: 10 }}>
                Quick test — click a sample ID:
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {apps.map((a) => (
                  <button
                    key={a.id}
                    style={S.btnGray}
                    onClick={() => { setTrackId(a.id); setTrackResult(a); }}
                  >
                    {a.id}{" "}
                    <span
                      style={{
                        color: statusColor[a.status],
                        fontSize: 11,
                        marginLeft: 4,
                      }}
                    >
                      ● {a.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── ADMIN ── */}
        {page === "admin" && (
          <>
            <h3 style={{ color: "#1a3a6b", marginBottom: 16 }}>🛡️ Admin Dashboard</h3>

            {/* Stats */}
            <div style={S.grid2}>
              {[
                ["Total Applications", apps.length, "#1a3a6b"],
                ["Pending", apps.filter((a) => a.status === "pending").length, "#f59e0b"],
                ["Approved", apps.filter((a) => a.status === "approved").length, "#10b981"],
                ["Rejected", apps.filter((a) => a.status === "rejected").length, "#ef4444"],
              ].map(([label, count, color]) => (
                <div
                  key={label}
                  style={{
                    background: color,
                    borderRadius: 10,
                    padding: "18px 20px",
                    color: "#fff",
                  }}
                >
                  <div style={{ fontSize: 32, fontWeight: 700 }}>{count}</div>
                  <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div style={S.card}>
              <h4 style={{ marginTop: 0, marginBottom: 16 }}>All Applications</h4>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr>
                      {["ID", "Name", "Phone", "Address", "Document", "Date", "Status", "Actions"].map(
                        (h) => (
                          <th key={h} style={S.th}>{h}</th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {apps.map((a) => (
                      <tr key={a.id}>
                        <td style={{ ...S.td, color: "#1a3a6b", fontWeight: 600 }}>{a.id}</td>
                        <td style={S.td}>{a.name}</td>
                        <td style={{ ...S.td, color: "#555" }}>{a.phone}</td>
                        <td style={{ ...S.td, color: "#555", fontSize: 13 }}>{a.address}</td>
                        <td style={{ ...S.td, fontSize: 13 }}>{a.doc}</td>
                        <td style={{ ...S.td, fontSize: 13 }}>{a.date}</td>
                        <td style={S.td}>
                          <span style={S.badge(a.status)}>{a.status.toUpperCase()}</span>
                        </td>
                        <td style={S.td}>
                          <div style={{ display: "flex", gap: 6 }}>
                            {a.status === "pending" && (
                              <>
                                <button
                                  style={S.btnGreen}
                                  onClick={() => handleAdminAction(a.id, "approved")}
                                >
                                  Approve
                                </button>
                                <button
                                  style={S.btnRed}
                                  onClick={() => handleAdminAction(a.id, "rejected")}
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            {a.status === "approved" && (
                              <button style={S.btn} onClick={() => generateCert(a)}>
                                Certificate
                              </button>
                            )}
                            {a.status === "rejected" && (
                              <button
                                style={S.btnGray}
                                onClick={() => handleAdminAction(a.id, "pending")}
                              >
                                Reset
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
