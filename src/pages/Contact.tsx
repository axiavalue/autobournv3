import React, { useState } from "react";
import { motion } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isMapMaximized, setIsMapMaximized] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, my name is ${formData.firstName} ${formData.lastName}. 
Email: ${formData.email}
Phone: ${formData.phone}

Message: 
${formData.message}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919176777222?text=${encodedText}`, "_blank");
  };

  return (
    <div
      style={{
        padding: "clamp(4rem, 8vw, 8rem) 0",
        background: "#F5F5F5",
        minHeight: "100vh",
      }}
    >
      <div className="container" style={{ maxWidth: "1200px" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(3rem, 5vw, 4rem)",
          }}
        >
          <p className="text-overline" style={{ marginBottom: "0.75rem" }}>
            Get In Touch
          </p>
          <h1
            className="headline-section"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Contact Us
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#4A4A4A",
              lineHeight: 1.8,
              maxWidth: "600px",
              margin: "1rem auto 0",
            }}
          >
            Schedule a private viewing, book a test drive, or simply have a
            conversation about your next luxury vehicle.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "3rem",
          }}
        >
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              background: "#FFFFFF",
              padding: "3rem",
              borderRadius: "24px",
              border: "1px solid #ECECEC",
              boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "1.5rem",
                fontWeight: 700,
                marginBottom: "2rem",
                color: "#2A2A2A",
              }}
            >
              Send a Message
            </h3>
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1.5rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "0.5rem",
                      fontWeight: 600,
                      fontSize: "0.875rem",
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
                      padding: "0.75rem",
                      borderRadius: "8px",
                      border: "1px solid #ECECEC",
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
                      padding: "0.75rem",
                      borderRadius: "8px",
                      border: "1px solid #ECECEC",
                    }}
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #ECECEC",
                  }}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                  }}
                >
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #ECECEC",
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
                  }}
                >
                  Message
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #ECECEC",
                    resize: "vertical",
                  }}
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "0.5rem" }}
                type="submit"
              >
                Submit Message
              </button>
            </form>
          </motion.div>

          {/* Details & Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <div
              style={{
                background: "#FFFFFF",
                padding: "3rem",
                borderRadius: "24px",
                border: "1px solid #ECECEC",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E10613"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <div>
                  <p
                    style={{
                      fontWeight: 600,
                      color: "#2A2A2A",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Visit Us
                  </p>
                  <p style={{ color: "#4A4A4A", lineHeight: 1.6 }}>
                    Auto Bourn cars, 137, Jawaharlal Nehru Salai, <br />
                    opposite to sunshine school, AGS Colony, <br />
                    Velachery, Chennai, Tamil Nadu 600042
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E10613"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <div>
                  <p
                    style={{
                      fontWeight: 600,
                      color: "#2A2A2A",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Call Us
                  </p>
                  <p style={{ color: "#4A4A4A" }}>+91 91767 77222</p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E10613"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <div>
                  <p
                    style={{
                      fontWeight: 600,
                      color: "#2A2A2A",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Email
                  </p>
                  <p style={{ color: "#4A4A4A" }}>contact@autobourncars.com</p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E10613"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <div>
                  <p
                    style={{
                      fontWeight: 600,
                      color: "#2A2A2A",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Hours
                  </p>
                  <p style={{ color: "#4A4A4A" }}>24 hours</p>
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#FFFFFF",
                padding: "1rem",
                borderRadius: "24px",
                border: "1px solid #ECECEC",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1rem",
                  padding: "0 1rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#2A2A2A",
                  }}
                >
                  Interactive Map
                </h3>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    type="button"
                    onClick={() => setIsMapMaximized(true)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "#E10613",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    Quick View
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <polyline points="9 21 3 21 3 15"></polyline>
                      <line x1="21" y1="3" x2="14" y2="10"></line>
                      <line x1="3" y1="21" x2="10" y2="14"></line>
                    </svg>
                  </button>
                  <a
                    href="https://maps.app.goo.gl/JMnM2oZ7gmpUbQJPA?g_st=awb"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "#E10613",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Google Maps
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  flexGrow: 1,
                  minHeight: "250px",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <iframe
                  src="https://maps.google.com/maps?q=Auto+Bourn+cars,+137,+Jawaharlal+Nehru+Salai,+opposite+to+sunshine+school,+AGS+Colony,+Velachery,+Chennai,+Tamil+Nadu+600042&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      {isMapMaximized && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
          onClick={() => setIsMapMaximized(false)}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1200px",
              height: "100%",
              maxHeight: "800px",
              background: "#FFF",
              borderRadius: "16px",
              overflow: "hidden",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsMapMaximized(false)}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "#FFF",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                zIndex: 10,
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2A2A2A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <iframe
              src="https://maps.google.com/maps?q=Auto+Bourn+cars,+137,+Jawaharlal+Nehru+Salai,+opposite+to+sunshine+school,+AGS+Colony,+Velachery,+Chennai,+Tamil+Nadu+600042&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
