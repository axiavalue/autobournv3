import React, { useState } from "react";
import { motion } from "motion/react";

export default function Sell() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    year: "",
    mileage: "",
    condition: "Excellent - No wear, runs perfectly",
    notes: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const text = `Sell Car Request:
Name: ${formData.firstName} ${formData.lastName}
Phone: ${formData.phone}
Email: ${formData.email}

Vehicle Details:
Make: ${formData.make}
Model: ${formData.model}
Year: ${formData.year}
Mileage: ${formData.mileage}
Condition: ${formData.condition}

Notes:
${formData.notes}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919176777222?text=${encodedText}`, "_blank");
  };

  return (
    <div
      style={{
        padding: "clamp(4rem, 8vw, 8rem) 0",
        background: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-15%",
          right: "-8%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(225, 6, 19, 0.03) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "-8%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(245, 245, 245, 0.8) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            maxWidth: "600px",
            margin: "0 auto clamp(2.5rem, 5vw, 3.5rem)",
          }}
        >
          <p className="text-overline" style={{ marginBottom: "0.75rem" }}>
            Sell or Trade-In
          </p>
          <h1 className="headline-section">Sell Your Luxury Car</h1>
          <p
            style={{
              fontSize: "1rem",
              color: "#8A8A8A",
              marginTop: "1rem",
              lineHeight: 1.7,
            }}
          >
            Get the best market value for your premium vehicle. Transparent
            valuation, instant offer, and seamless process.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            background: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            borderRadius: "24px",
            padding: "clamp(1.75rem, 4vw, 3rem)",
            border: "1px solid rgba(236, 236, 236, 0.6)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "clamp(2rem, 4vw, 3rem)",
              gap: 0,
            }}
          >
            {[1, 2, 3].map((num, i) => (
              <React.Fragment key={num}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-primary)",
                      fontWeight: 700,
                      fontSize: "0.875rem",
                      color: step >= num ? "#FFFFFF" : "#8A8A8A",
                      background: step >= num ? "#2A2A2A" : "#F5F5F5",
                      cursor: "pointer",
                      position: "relative",
                      zIndex: 2,
                      border: step >= num ? "none" : "1px solid #ECECEC",
                      transition: "all 0.3s",
                    }}
                    onClick={() => setStep(num)}
                  >
                    {num}
                  </div>
                  <p
                    style={{
                      fontSize: "0.625rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginTop: "0.5rem",
                      color: step >= num ? "#E10613" : "#B0B0B0",
                      whiteSpace: "nowrap",
                      transition: "color 0.3s",
                    }}
                  >
                    {num === 1
                      ? "Vehicle Details"
                      : num === 2
                        ? "Condition"
                        : "Contact"}
                  </p>
                </div>
                {i < 2 && (
                  <div
                    style={{
                      width: "clamp(30px, 8vw, 80px)",
                      height: "2px",
                      background: step > num ? "#2A2A2A" : "#ECECEC",
                      transition: "background 0.4s",
                      marginBottom: "1.5rem",
                      marginLeft: "4px",
                      marginRight: "4px",
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          <form style={{ textAlign: "left" }}>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Make
                    </label>
                    <input
                      type="text"
                      name="make"
                      value={formData.make}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="e.g., Mercedes-Benz"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Model
                    </label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="e.g., S-Class"
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Year
                    </label>
                    <input
                      type="number"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="2021"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Mileage (km)
                    </label>
                    <input
                      type="number"
                      name="mileage"
                      value={formData.mileage}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="15000"
                    />
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setStep(2)}
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "0.5rem",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "#2A2A2A",
                    }}
                  >
                    Overall Condition
                  </label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1rem",
                      borderRadius: "12px",
                      border: "1px solid #ECECEC",
                      background: "#FAFAFA",
                    }}
                  >
                    <option>Excellent - No wear, runs perfectly</option>
                    <option>Good - Minor wear, runs well</option>
                    <option>Fair - Noticeable wear, needs some work</option>
                  </select>
                </div>
                <div style={{ marginBottom: "2rem" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "0.5rem",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "#2A2A2A",
                    }}
                  >
                    Additional Notes (Modifications, Issues, etc.)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1rem",
                      borderRadius: "12px",
                      border: "1px solid #ECECEC",
                      background: "#FAFAFA",
                      resize: "vertical",
                    }}
                    placeholder="Describe any specific features or known issues..."
                  ></textarea>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setStep(3)}
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "0.5rem",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#2A2A2A",
                      }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "0.875rem 1rem",
                        borderRadius: "12px",
                        border: "1px solid #ECECEC",
                        background: "#FAFAFA",
                      }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSubmit}
                  >
                    Submit Details
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
