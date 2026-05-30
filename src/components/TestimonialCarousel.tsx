import React from "react";
import { motion } from "motion/react";
import { Testimonial } from "../data/vehicles";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        margin: "0 auto",
        overflow: "hidden",
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
        style={{ display: "inline-flex", gap: "2rem", padding: "2rem 0" }}
      >
        {[...testimonials, ...testimonials].map((testimonial, index) => (
          <div
            key={`${testimonial.name}-${index}`}
            style={{
              width: "clamp(300px, 80vw, 450px)",
              flexShrink: 0,
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "2.5rem 2rem",
              border: "1px solid #ECECEC",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.03)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              whiteSpace: "normal",
              position: "relative",
            }}
          >
            <div>
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "2rem",
                  fontSize: "8rem",
                  lineHeight: 1,
                  fontFamily: "var(--font-primary), serif",
                  color: "rgba(225,6,19,0.04)",
                  userSelect: "none",
                  pointerEvents: "none",
                  fontWeight: 900,
                }}
              >
                “
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "0.25rem",
                  marginBottom: "1.25rem",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <span
                    key={j}
                    style={{ color: "#E10613", fontSize: "1.125rem" }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-secondary)",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: "#2A2A2A",
                  fontWeight: 300,
                  marginBottom: "2rem",
                  fontStyle: "italic",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                &ldquo;{testimonial.content}&rdquo;
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #F5F5F5",
                paddingTop: "1.5rem",
                position: "relative",
                zIndex: 2,
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #F5F5F5 0%, #ECECEC 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: "#2A2A2A",
                    border: "1px solid #E10613",
                  }}
                >
                  {testimonial.name[0]}
                </div>
                <div>
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      color: "#2A2A2A",
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "#8A8A8A" }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <div
                style={{
                  background: "rgba(225,6,19,0.06)",
                  color: "#E10613",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: "999px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {testimonial.vehicle}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
