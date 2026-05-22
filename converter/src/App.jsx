import { useState, useCallback } from "react";

const PRESET_TOTALS = [20, 25, 30, 40, 50, 60, 75, 80];

function ScoreRow({ index, total, onUpdate, onRemove }) {
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);

  const numVal = parseFloat(input);
  const isValid = input !== "" && !isNaN(numVal) && numVal >= 0 && numVal <= total;
  const converted = isValid ? Math.round((numVal / total) * 100) : null;

  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d*$/.test(val)) {
      setInput(val);
      onUpdate(index, val === "" || isNaN(parseFloat(val)) ? null : parseFloat(val));
    }
  };

  const grade =
    converted === null
      ? null
      : converted >= 90
        ? { label: "A+", color: "#00e5a0" }
        : converted >= 80
          ? { label: "A", color: "#00c9e0" }
          : converted >= 70
            ? { label: "B+", color: "#6ab4ff" }
            : converted >= 60
              ? { label: "B", color: "#a78bfa" }
              : converted >= 50
                ? { label: "C", color: "#fbbf24" }
                : converted >= 33
                  ? { label: "D", color: "#fb923c" }
                  : { label: "F", color: "#f87171" };

  return (
    <div
      className="flex items-center gap-3 group"
      style={{
        animation: "slideIn 0.3s ease forwards",
        animationDelay: `${index * 40}ms`,
        opacity: 0,
      }}
    >
      {/* Student # */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.4)",
          flexShrink: 0,
          fontFamily: "monospace",
        }}
      >
        {index + 1}
      </div>

      {/* Input */}
      <div style={{ flex: 1, position: "relative" }}>
        <input
          type="text"
          inputMode="decimal"
          placeholder={`0 – ${total}`}
          value={input}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: focused
              ? "rgba(255,255,255,0.08)"
              : "rgba(255,255,255,0.04)",
            border: `1.5px solid ${input === ""
                ? focused
                  ? "rgba(255,255,255,0.25)"
                  : "rgba(255,255,255,0.1)"
                : isValid
                  ? "rgba(0,229,160,0.5)"
                  : "rgba(248,113,113,0.5)"
              }`,
            borderRadius: 10,
            padding: "10px 14px",
            color: "#fff",
            fontSize: 15,
            outline: "none",
            transition: "all 0.2s",
            fontFamily: "'DM Mono', monospace",
            boxSizing: "border-box",
          }}
        />
        {input !== "" && !isValid && (
          <div
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 11,
              color: "#f87171",
            }}
          >
            max {total}
          </div>
        )}
      </div>

      {/* Arrow */}
      <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 16, flexShrink: 0 }}>→</div>

      {/* Result */}
      <div
        style={{
          width: 90,
          height: 44,
          borderRadius: 10,
          background:
            converted !== null
              ? `linear-gradient(135deg, ${grade.color}22, ${grade.color}11)`
              : "rgba(255,255,255,0.03)",
          border: `1.5px solid ${converted !== null ? grade.color + "55" : "rgba(255,255,255,0.08)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          transition: "all 0.25s",
          flexShrink: 0,
        }}
      >
        {converted !== null ? (
          <>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: grade.color,
                fontFamily: "'DM Mono', monospace",
              }}
            >
              {converted}
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: grade.color,
                opacity: 0.8,
              }}
            >
              {grade.label}
            </span>
          </>
        ) : (
          <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>—</span>
        )}
      </div>

      {/* Remove */}
      <button
        onClick={() => onRemove(index)}
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.25)",
          cursor: "pointer",
          fontSize: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s",
          flexShrink: 0,
          padding: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(248,113,113,0.15)";
          e.currentTarget.style.borderColor = "rgba(248,113,113,0.4)";
          e.currentTarget.style.color = "#f87171";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
          e.currentTarget.style.color = "rgba(255,255,255,0.25)";
        }}
      >
        ×
      </button>
    </div>
  );
}

export default function App() {
  const [total, setTotal] = useState(null);
  const [customTotal, setCustomTotal] = useState("");
  const [rows, setRows] = useState([]);
  const [values, setValues] = useState([]);
  const [customFocused, setCustomFocused] = useState(false);

  const effectiveTotal =
    total === "custom"
      ? parseFloat(customTotal) || null
      : total;

  const handleSelectTotal = (val) => {
    setTotal(val);
    setCustomTotal("");
    setRows([]);
    setValues([]);
  };

  const addRow = () => {
    setRows((r) => [...r, Date.now()]);
    setValues((v) => [...v, null]);
  };

  const updateValue = useCallback((index, val) => {
    setValues((v) => {
      const next = [...v];
      next[index] = val;
      return next;
    });
  }, []);

  const removeRow = useCallback((index) => {
    setRows((r) => r.filter((_, i) => i !== index));
    setValues((v) => v.filter((_, i) => i !== index));
  }, []);

  const validValues = values.filter((v) => v !== null && effectiveTotal && v >= 0 && v <= effectiveTotal);
  const converted = validValues.map((v) => Math.round((v / effectiveTotal) * 100));
  const avg = converted.length ? Math.round(converted.reduce((a, b) => a + b, 0) / converted.length) : null;
  const highest = converted.length ? Math.max(...converted) : null;
  const lowest = converted.length ? Math.min(...converted) : null;
  const passed = converted.filter((c) => c >= 33).length;

  const reset = () => {
    setTotal(null);
    setCustomTotal("");
    setRows([]);
    setValues([]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        fontFamily: "'DM Sans', sans-serif",
        color: "#fff",
        padding: "24px 16px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background orbs */}
      <div
        style={{
          position: "fixed",
          top: -120,
          right: -80,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: -100,
          left: -60,
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,229,160,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>

      <div style={{ maxWidth: 560, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36, animation: "fadeUp 0.5s ease forwards" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 8 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "linear-gradient(135deg, #6366f1, #00e5a0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🪐
            </div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>
              Orbital Coaching
            </h1>
          </div>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            Marks → 100 Scale Converter
          </p>
        </div>

        {/* Step 1: Select total */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            animation: "fadeUp 0.5s ease 0.1s forwards",
            opacity: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: total ? "linear-gradient(135deg, #6366f1, #00e5a0)" : "rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
                transition: "all 0.3s",
              }}
            >
              {total ? "✓" : "1"}
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>
              Select exam total marks
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            {PRESET_TOTALS.map((t) => (
              <button
                key={t}
                onClick={() => handleSelectTotal(t)}
                style={{
                  padding: "7px 16px",
                  borderRadius: 8,
                  border: `1.5px solid ${total === t ? "#6366f1" : "rgba(255,255,255,0.1)"}`,
                  background: total === t ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.04)",
                  color: total === t ? "#a5b4fc" : "rgba(255,255,255,0.6)",
                  fontWeight: total === t ? 600 : 400,
                  cursor: "pointer",
                  fontSize: 14,
                  transition: "all 0.15s",
                  fontFamily: "'DM Mono', monospace",
                }}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => handleSelectTotal("custom")}
              style={{
                padding: "7px 16px",
                borderRadius: 8,
                border: `1.5px solid ${total === "custom" ? "#00e5a0" : "rgba(255,255,255,0.1)"}`,
                background: total === "custom" ? "rgba(0,229,160,0.1)" : "rgba(255,255,255,0.04)",
                color: total === "custom" ? "#00e5a0" : "rgba(255,255,255,0.6)",
                fontWeight: total === "custom" ? 600 : 400,
                cursor: "pointer",
                fontSize: 13,
                transition: "all 0.15s",
              }}
            >
              Custom
            </button>
          </div>

          {total === "custom" && (
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter total marks (e.g. 45)"
              value={customTotal}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) setCustomTotal(e.target.value);
              }}
              onFocus={() => setCustomFocused(true)}
              onBlur={() => setCustomFocused(false)}
              autoFocus
              style={{
                width: "100%",
                background: customFocused ? "rgba(0,229,160,0.06)" : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${customFocused ? "rgba(0,229,160,0.5)" : "rgba(255,255,255,0.1)"}`,
                borderRadius: 10,
                padding: "10px 14px",
                color: "#fff",
                fontSize: 15,
                outline: "none",
                fontFamily: "'DM Mono', monospace",
                transition: "all 0.2s",
              }}
            />
          )}

          {effectiveTotal && (
            <div
              style={{
                marginTop: 10,
                fontSize: 13,
                color: "rgba(0,229,160,0.8)",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span>✓</span>
              <span>Each mark will be converted out of <strong>{effectiveTotal}</strong></span>
            </div>
          )}
        </div>

        {/* Step 2: Enter marks */}
        {effectiveTotal && (
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              animation: "fadeUp 0.35s ease forwards",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: rows.length > 0 ? "linear-gradient(135deg, #6366f1, #00e5a0)" : "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  2
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>
                  Enter student marks
                </span>
              </div>
              {rows.length > 0 && (
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                  {validValues.length}/{rows.length} filled
                </span>
              )}
            </div>

            {rows.length > 0 && (
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <div style={{ flex: 1 }} />
                <div style={{ width: 90, textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>
                  OUT OF 100
                </div>
                <div style={{ width: 28 }} />
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {rows.map((key, i) => (
                <ScoreRow
                  key={key}
                  index={i}
                  total={effectiveTotal}
                  onUpdate={updateValue}
                  onRemove={removeRow}
                />
              ))}
            </div>

            <button
              onClick={addRow}
              style={{
                marginTop: rows.length > 0 ? 12 : 0,
                width: "100%",
                padding: "10px",
                borderRadius: 10,
                border: "1.5px dashed rgba(99,102,241,0.4)",
                background: "rgba(99,102,241,0.05)",
                color: "rgba(165,180,252,0.8)",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 500,
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(99,102,241,0.7)";
                e.currentTarget.style.background = "rgba(99,102,241,0.1)";
                e.currentTarget.style.color = "#a5b4fc";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)";
                e.currentTarget.style.background = "rgba(99,102,241,0.05)";
                e.currentTarget.style.color = "rgba(165,180,252,0.8)";
              }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
              Add student
            </button>
          </div>
        )}

        {/* Stats panel */}
        {converted.length >= 2 && (
          <div
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(0,229,160,0.05))",
              border: "1px solid rgba(99,102,241,0.2)",
              borderRadius: 16,
              padding: 20,
              animation: "fadeUp 0.35s ease forwards",
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.5)", marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
              Class Summary
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
              {[
                { label: "Average", value: avg, color: "#a5b4fc" },
                { label: "Highest", value: highest, color: "#00e5a0" },
                { label: "Lowest", value: lowest, color: "#fb923c" },
                { label: "Passed", value: `${passed}/${converted.length}`, color: "#60a5fa" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    borderRadius: 10,
                    padding: "12px 8px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: stat.color,
                      fontFamily: "'DM Mono', monospace",
                      lineHeight: 1.2,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 3 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reset */}
        {(rows.length > 0 || total) && (
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <button
              onClick={reset}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255,255,255,0.25)",
                cursor: "pointer",
                fontSize: 13,
                textDecoration: "underline",
                padding: 0,
              }}
            >
              Reset everything
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
