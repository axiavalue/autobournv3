import React from "react";

const footerLinks = {
  inventory: [
    { label: "Browse Collection", href: "/inventory" },
    { label: "Mercedes-Benz", href: "/inventory?brand=mercedes" },
    { label: "BMW", href: "/inventory?brand=bmw" },
    { label: "Audi", href: "/inventory?brand=audi" },
    { label: "Land Rover", href: "/inventory?brand=land-rover" },
    { label: "Jaguar", href: "/inventory?brand=jaguar" },
  ],
  services: [
    { label: "Finance", href: "/contact" },
    { label: "Insurance", href: "/contact" },
    { label: "Sell Your Car", href: "/sell" },
    { label: "Trade-In", href: "/sell" },
    { label: "Warranty", href: "/about" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer
      id="site-footer"
      style={{
        background: "#FAFAFA",
        borderTop: "1px solid #ECECEC",
      }}
    >
      {/* Main Footer */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5rem) clamp(1.5rem, 4vw, 3rem)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "clamp(2rem, 4vw, 4rem)",
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: "320px" }}>
            <a
              href="/"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <img
                  src="https://auto-bourn.vercel.app/logo.jpg"
                  alt="Auto Bourn Logo"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#2A2A2A",
                }}
              >
                AUTO <span style={{ color: "#E10613" }}>BOURN</span>
              </span>
            </a>
            <p
              style={{
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                color: "#8A8A8A",
                marginBottom: "1.5rem",
              }}
            >
              India's premier luxury pre-owned automotive platform. Every
              vehicle curated, certified, and presented with museum-quality
              precision.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                {
                  name: "Instagram",
                  url: "https://www.instagram.com/autobourncars?igsh=dnM5dG1zdWphbjNp",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  ),
                },
                {
                  name: "Phone",
                  url: "tel:+919176777222",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  ),
                },
                {
                  name: "WhatsApp",
                  url: "https://wa.me/919176777222",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ),
                },
                {
                  name: "YouTube",
                  url: "https://www.youtube.com/@AutobournUsedcars",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    border: "1px solid #DADADA",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#8A8A8A",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                  }}
                  className="social-icon"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Inventory */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "0.8125rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#2A2A2A",
                marginBottom: "1.25rem",
              }}
            >
              Inventory
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {footerLinks.inventory.map((link) => (
                <li key={link.label} style={{ marginBottom: "0.625rem" }}>
                  <a
                    href={link.href}
                    className="footer-link"
                    style={{
                      textDecoration: "none",
                      color: "#8A8A8A",
                      fontSize: "0.9375rem",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "0.8125rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#2A2A2A",
                marginBottom: "1.25rem",
              }}
            >
              Services
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {footerLinks.services.map((link) => (
                <li key={link.label} style={{ marginBottom: "0.625rem" }}>
                  <a
                    href={link.href}
                    className="footer-link"
                    style={{
                      textDecoration: "none",
                      color: "#8A8A8A",
                      fontSize: "0.9375rem",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-primary)",
                fontSize: "0.8125rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#2A2A2A",
                marginBottom: "1.25rem",
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {footerLinks.company.map((link) => (
                <li key={link.label} style={{ marginBottom: "0.625rem" }}>
                  <a
                    href={link.href}
                    className="footer-link"
                    style={{
                      textDecoration: "none",
                      color: "#8A8A8A",
                      fontSize: "0.9375rem",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid #ECECEC",
          padding: "1.5rem clamp(1.5rem, 4vw, 3rem)",
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p
          style={{
            fontSize: "0.8125rem",
            color: "#B0B0B0",
          }}
        >
          © {new Date().getFullYear()} Auto Bourn. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a
            href="#privacy"
            className="footer-link"
            style={{
              textDecoration: "none",
              color: "#B0B0B0",
              fontSize: "0.8125rem",
              transition: "color 0.3s ease",
            }}
          >
            Privacy Policy
          </a>
          <a
            href="#terms"
            className="footer-link"
            style={{
              textDecoration: "none",
              color: "#B0B0B0",
              fontSize: "0.8125rem",
              transition: "color 0.3s ease",
            }}
          >
            Terms & Conditions
          </a>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: #E10613 !important;
        }
        .social-icon:hover {
          border-color: #E10613 !important;
          color: #E10613 !important;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
