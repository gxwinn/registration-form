function FormField({ label, error, children }) {
  return (
    <div style={{ marginBottom: "20px", fontFamily: "sans-serif" }}>
      <label style={{ display: "block", marginBottom: "6px", fontWeight: "600", fontSize: "14px" }}>
        {label}
      </label>
      {children}
      {error && (
        <p style={{ color: "#d93025", margin: "4px 0 0 0", fontSize: "12px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
