import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import TestimonialCarousel from "../components/TestimonialCarousel";
import { testimonials } from "../data/vehicles";

const coreValues = [
  {
    title: "Transparency",
    description:
      "Complete honesty in vehicle histories, pricing, and every interaction we have with our clients.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#E10613"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ),
  },
  {
    title: "Excellence",
    description:
      "We strive for perfection in curating, inspecting, and presenting the finest pre-owned luxury vehicles in the market.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#E10613"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ),
  },
  {
    title: "Trust",
    description:
      "Building lasting relationships with our clients through unwavering reliability and expert automotive counsel.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#E10613"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
  },
  {
    title: "Innovation",
    description:
      "Embracing modern technology and processes to deliver a frictionless, seamless car-buying journey for everyone.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#E10613"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
  },
];

export default function About() {
  return (
    <div
      style={{ paddingTop: "80px", minHeight: "100vh", background: "#FFFFFF" }}
    >
      {/* SECTION 1: THE SWAPPED IMAGE 1 (FOUNDER - RECTANGULAR) NOW AT TOP */}
      <section
        style={{
          background: "#FFFFFF",
          padding: "clamp(3rem, 8vw, 6rem) 0",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "clamp(2rem, 6vw, 4rem)",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4/5",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.06)",
                  border: "1px solid #ECECEC",
                }}
              >
                <img
                  src="https://auto-bourn.vercel.app/AutoBourn-Founder.png"
                  alt="Mr. S. Prasanna - Founder of Auto Bourn"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-overline" style={{ marginBottom: "0.75rem" }}>
                About Auto Bourn
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  fontWeight: 700,
                  color: "#2A2A2A",
                  marginBottom: "1.5rem",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                Redefining
                <br />
                Pre-Owned <span style={{ color: "#E10613" }}>Luxury</span>
              </h2>
              <div
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  color: "#4A4A4A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                <p>
                  Auto Bourn was founded with a singular vision — to transform the
                  pre-owned luxury car experience in India. We believe every premium
                  vehicle deserves to be presented, sold, and owned with the same
                  reverence as when it first left the showroom.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERO TEXT NOW BELOW FOUNDER */}
      <section
        style={{
          padding: "clamp(3rem, 8vw, 6rem) 0",
          background: "#FFFFFF",
          borderTop: "1px solid #F5F5F5",
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: "700px" }}
          >
            <p className="text-overline" style={{ marginBottom: "0.75rem" }}>
              Founder's Note
            </p>
            <h2
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 700,
                color: "#2A2A2A",
                marginBottom: "1.5rem",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Driven by Passion,
              <br />
              Built on <span style={{ color: "#E10613" }}>Trust</span>
            </h2>
            <div
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                lineHeight: 1.8,
                color: "#4A4A4A",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              <p>
                Welcome to Auto Bourn. Our journey began with a simple but
                profound observation: the pre-owned luxury car market in India
                lacked the transparency, precision, and customer-first care
                that a discerning client deserves.
              </p>
              <p>
                At Auto Bourn, we do not just trade premium vehicles; we
                curate automotive masterpieces. Every car that enters our
                collection is selected with meticulous attention to detail and
                undergoes a strict 200+ point quality inspection and
                certification. We believe that buying a pre-owned car should
                feel just as prestigious, clean, and exciting as driving a
                brand-new one out of the showroom.
              </p>
              <p>
                Thank you for choosing Auto Bourn to be a part of your luxury
                driving journey. We look forward to offering you the finest
                experience, built on transparency and absolute commitment.
              </p>
            </div>
            <div
              style={{
                marginTop: "2.5rem",
                borderTop: "1px solid #F0F0F0",
                paddingTop: "1.5rem",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#2A2A2A",
                  marginBottom: "0.25rem",
                }}
              >
                Mr. S. Prasanna
              </p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "#E10613",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Founder & Managing Director, Auto Bourn
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: THE SWAPPED IMAGE 2 (SHOWROOM) */}
      <section
        style={{ background: "#F5F5F5", padding: "clamp(4rem, 8vw, 8rem) 0" }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "clamp(2rem, 6vw, 4rem)",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-overline" style={{ marginBottom: "0.75rem" }}>
                Our Facility
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  fontWeight: 700,
                  color: "#2A2A2A",
                  marginBottom: "1.5rem",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                World-Class <span style={{ color: "#E10613" }}>Showroom</span>
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  color: "#4A4A4A",
                  marginBottom: "1.5rem",
                }}
              >
                Every vehicle that joins our collection has passed our rigorous
                multi-point inspection by certified master technicians. Visiting
                our showroom is an experience designed around your comfort and
                absolute luxury.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Showroom image previously in first position, now here */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/9",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.06)",
                  border: "1px solid #ECECEC",
                }}
              >
                <img
                  src="https://auto-bourn.vercel.app/vehicles/hero-showroom.png"
                  alt="Showroom"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: STATS & VALUES */}
      <section
        style={{ background: "#FFFFFF", padding: "clamp(4rem, 8vw, 8rem) 0" }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: "center",
              marginBottom: "clamp(3rem, 5vw, 4rem)",
            }}
          >
            <p className="text-overline" style={{ marginBottom: "0.5rem" }}>
              Our Principles
            </p>
            <h2 className="headline-section">Core Values</h2>
          </motion.div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "2rem",
            }}
          >
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  background: "#FAFAFA",
                  padding: "2.5rem",
                  borderRadius: "24px",
                  border: "1px solid #ECECEC",
                }}
              >
                <div style={{ display: "flex", marginBottom: "1.5rem" }}>
                  {value.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#2A2A2A",
                    marginBottom: "1rem",
                  }}
                >
                  {value.title}
                </h3>
                <p
                  style={{
                    color: "#4A4A4A",
                    lineHeight: 1.6,
                    fontSize: "0.9375rem",
                  }}
                >
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: TESTIMONIALS */}
      <section
        style={{ background: "#F5F5F5", padding: "clamp(4rem, 8vw, 8rem) 0" }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: "center",
              marginBottom: "clamp(3rem, 5vw, 4rem)",
            }}
          >
            <p className="text-overline" style={{ marginBottom: "0.5rem" }}>
              Testimonials
            </p>
            <h2 className="headline-section">Client Stories</h2>
          </motion.div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* SECTION 6: CTA */}
      <section
        style={{ background: "#FFFFFF", padding: "clamp(4rem, 8vw, 8rem) 0" }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}
          >
            <h2
              className="headline-section"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                marginBottom: "1.5rem",
              }}
            >
              Experience the{" "}
              <span style={{ color: "#E10613" }}>Difference</span>
            </h2>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#8A8A8A",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
              }}
            >
              Visit our showroom or browse our collection online.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <Link
                to="/inventory"
                className="btn btn-primary btn-lg"
                style={{ textDecoration: "none" }}
              >
                View Inventory
              </Link>
              <Link
                to="/contact"
                className="btn btn-secondary btn-lg"
                style={{ textDecoration: "none" }}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
