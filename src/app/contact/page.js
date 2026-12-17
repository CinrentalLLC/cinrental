"use client";

import { useState } from "react";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Message was sent successfully!");

        setFormData({
          name: "",
          phone: "",
          email: "",
          projectType: "",
          message: "",
        });
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, rgba(255,140,0,0.18) 0%, #050505 55%)",
        color: "white",
        padding: "25px 20px 50px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          paddingBottom: "25px",
        }}
      >
        <Link
          href="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          href="/contact"
          style={{
            color: "#ffd000",
            textDecoration: "none",
          }}
        >
          Contact
        </Link>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "56px",
            marginBottom: "10px",
            fontWeight: "700",
          }}
        >
          Contact Cin Rental
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#cccccc",
            marginBottom: "60px",
            fontSize: "18px",
          }}
        >
          Camera Rentals • Production Services • Studio Rentals
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "24px",
              padding: "40px",
              backdropFilter: "blur(10px)",
            }}
          >
            <h2
              style={{
                fontSize: "32px",
                marginBottom: "25px",
              }}
            >
              Get In Touch
            </h2>

            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ color: "#ffd000" }}>Email</h3>

              <p>shiva@cinrental.com</p>

              <p>faez@cinrental.com</p>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ color: "#ffd000" }}>Phone</h3>

              <p>(818) 918-8981</p>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ color: "#ffd000" }}>Location</h3>

              <p>
                10523 Burbank BLVD,
                <br />
                North Hollywood, CA 91601
              </p>
            </div>

            <div
              style={{
                marginTop: "40px",
              }}
            >
              <h3
                style={{
                  color: "#ffd000",
                  marginBottom: "18px",
                }}
              >
                Social Media
              </h3>

              <div
                style={{
                  display: "flex",
                  gap: "22px",
                  alignItems: "center",
                }}
              >
                <a
                  href="https://www.instagram.com/cinrental/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cin Rental on Instagram"
                >
                  <FaInstagram
                    aria-hidden="true"
                    style={{
                      fontSize: "30px",
                      color: "#E4405F",
                    }}
                  />
                </a>

                <a
                  href="https://www.facebook.com/cinrental"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cin Rental on Facebook"
                >
                  <FaFacebookF
                    aria-hidden="true"
                    style={{
                      fontSize: "30px",
                      color: "#1877F2",
                    }}
                  />
                </a>

                <a
                  href="https://x.com/CinRental"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cin Rental on X"
                >
                  <FaXTwitter
                    aria-hidden="true"
                    style={{
                      fontSize: "30px",
                      color: "#ffffff",
                    }}
                  />
                </a>

                <a
                  href="https://www.tiktok.com/@cinrental"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cin Rental on TikTok"
                >
                  <FaTiktok
                    aria-hidden="true"
                    style={{
                      fontSize: "30px",
                      color: "#ffffff",
                    }}
                  />
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cin Rental on YouTube"
                >
                  <FaYoutube
                    aria-hidden="true"
                    style={{
                      fontSize: "34px",
                      color: "#FF0000",
                    }}
                  />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "24px",
              padding: "40px",
              backdropFilter: "blur(10px)",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Select Project Type</option>

              <option>Camera Rental</option>

              <option>Production Service</option>

              <option>Podcast Studio</option>

              <option>Music Video</option>

              <option>Live Event</option>

              <option>Short Film</option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleChange}
              rows={8}
              required
              style={{
                ...inputStyle,
                resize: "none",
              }}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#ffd000",
                color: "black",
                border: "none",
                borderRadius: "14px",
                padding: "16px",
                fontSize: "18px",
                fontWeight: "700",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(255,255,255,0.06)",
  color: "white",
  fontSize: "16px",
  outline: "none",
};