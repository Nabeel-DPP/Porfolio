export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "72px",
      }}
    >
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#e10600" }}>
        FULL-STACK SOFTWARE ENGINEER
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 0.95, textTransform: "uppercase" }}>
          Nabeel Hussain
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 28, color: "#cfcfcf", maxWidth: 860 }}>
          SaaS platforms, real-time applications, and connected device experiences. Lahore, Pakistan.
        </div>
      </div>
    </div>
  );
}
