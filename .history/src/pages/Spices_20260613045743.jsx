
      {spices.length === 0 && <p>No spices yet. Add one!</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {spices.map((spice) => (
          <div
            key={spice._id}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              border: "1px solid #F3D2C1",
            }}
          >
            <h2 style={{ color: "#C97C5D", marginBottom: "8px" }}>
              {spice.name}
            </h2>

            {spice.origin && (
              <p style={{ fontSize: "14px", color: "#555" }}>
                <strong>Origin:</strong> {spice.origin}
              </p>
            )}

            {spice.heatLevel && (
              <p style={{ fontSize: "14px", color: "#555" }}>
                <strong>Heat level:</strong> {spice.heatLevel}
              </p>
            )}

            <div style={{ marginTop: "12px" }}>
              <button
                onClick={() => navigate(`/edit-spice/${spice._id}`)}
                style={{
                  width: "100%",
                  background:
                    "linear-gradient(135deg, #9B5DE5, #F15BB5)",
                  color: "white",
                  border: "none",
                  borderRadius: "999px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}