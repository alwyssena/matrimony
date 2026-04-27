import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

  .contact-root {
    font-family: 'DM Sans', sans-serif;
    background: #1a3d3a;
    min-height: 100vh;
  }

  /* Navbar */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 40px;
    background: #f5f0eb;
    border-bottom: 1px solid #e0d8d0;
  }
  .nav-logo { display: flex; align-items: center; gap: 10px; }
  .logo-icon {
    width: 38px; height: 38px; border-radius: 50%;
    background: linear-gradient(135deg, #c8a04a, #e8c068);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 700; color: #fff;
    font-family: 'Playfair Display', serif;
  }
  .logo-text { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #1a1a1a; }
  .logo-text span { color: #c8392b; }
  .nav-links { display: flex; gap: 32px; }
  .nav-links a { font-size: 14px; font-weight: 500; color: #333; text-decoration: none; cursor: pointer; }
  .nav-links a:hover { color: #c8392b; }
  .nav-btns { display: flex; gap: 10px; align-items: center; }
  .btn-register { background: #22c55e; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
  .btn-admin    { background: #e8a020; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
  .btn-login    { background: #3b82f6; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }

  /* Hero */
  .hero { text-align: center; padding: 52px 40px 40px; }
  .hero h1 { font-family: 'Playfair Display', serif; font-size: 42px; font-weight: 700; color: #fff; margin: 0 0 14px; }
  .hero h1 span { color: #5dd4b8; }
  .hero p { font-size: 15px; color: #9ecfc6; max-width: 520px; margin: 0 auto; line-height: 1.7; }

  /* Cards */
  .cards-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    padding: 0 40px 48px;
    max-width: 1100px;
    margin: 0 auto;
  }
  .card { background: #fff; border-radius: 16px; padding: 32px; }
  .card-title { font-size: 18px; font-weight: 700; color: #1a1a1a; margin: 0 0 24px; }

  /* Info rows */
  .info-row { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 22px; }
  .icon-circle { width: 42px; height: 42px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .icon-blue   { background: #3b82f6; }
  .icon-green  { background: #22c55e; }
  .icon-orange { background: #f97316; }
  .icon-purple { background: #a855f7; }
  .info-label { font-size: 15px; font-weight: 700; color: #1a1a1a; margin: 0 0 4px; }
  .info-text  { font-size: 13px; color: #666; line-height: 1.6; margin: 0; }

  /* Form */
  .form-title { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 700; color: #1a1a1a; margin: 0 0 24px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .form-label { font-size: 13px; font-weight: 500; color: #444; }
  .form-input {
    border: 1px solid #d1d5db; border-radius: 8px; padding: 10px 14px;
    font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none;
    color: #1a1a1a; background: #fafafa; transition: border 0.2s;
  }
  .form-input:focus { border-color: #3b82f6; background: #fff; }
  .form-textarea {
    border: 1px solid #d1d5db; border-radius: 8px; padding: 10px 14px;
    font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none;
    color: #1a1a1a; background: #fafafa; resize: none; min-height: 90px; transition: border 0.2s;
  }
  .form-textarea:focus { border-color: #3b82f6; background: #fff; }
  .btn-send {
    width: 100%; padding: 13px; background: #3b82f6; color: #fff;
    border: none; border-radius: 8px; font-size: 15px; font-weight: 600;
    cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background 0.2s;
  }
  .btn-send:hover { background: #2563eb; }
`;

const IconWrapper = ({ colorClass, children }) => (
  <div className={`icon-circle ${colorClass}`}>{children}</div>
);

const SVGIcon = ({ d, extra }) => (
  <svg width="20" height="20" fill="none" stroke="#fff" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d={d} />
    {extra}
  </svg>
);

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    alert(`Message sent!\nName: ${form.name}\nEmail: ${form.email}`);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="contact-root">

        {/* Navbar */}
        <nav className="nav">
          <div className="nav-logo">
            <div className="logo-icon">V</div>
            <div className="logo-text"><span>Vikshana</span> Matrimony</div>
          </div>
          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact Us</a>
          </div>
          <div className="nav-btns">
            <button className="btn-register">Register Now</button>
            <button className="btn-admin">Admin Login</button>
            <button className="btn-login">Log In</button>
          </div>
        </nav>

        {/* Hero */}
        <div className="hero">
          <h1>Contact <span>Us</span></h1>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        {/* Cards */}
        <div className="cards-row">

          {/* Office Info */}
          <div className="card">
            <div className="card-title">Our Office</div>

            <div className="info-row">
              <IconWrapper colorClass="icon-blue">
                <SVGIcon d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                  extra={<circle cx="12" cy="9" r="2.5" fill="#fff" stroke="none" />} />
              </IconWrapper>
              <div>
                <p className="info-label">Address</p>
                <p className="info-text">
                  Pillar No 44, 20-1-244, Korlagunta junction, Tirupati Bypass road<br />
                  Tirupati, Andhra Pradesh - 517501, India
                </p>
              </div>
            </div>

            <div className="info-row">
              <IconWrapper colorClass="icon-green">
                <SVGIcon d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18a2 2 0 012-2H5a2 2 0 012 1.72 12.05 12.05 0 00.57 2.57 2 2 0 01-.45 2.11L6.09 7a16 16 0 006.72 6.72l1.12-1.12a2 2 0 012.11-.45 12.05 12.05 0 002.57.57A2 2 0 0122 16.92z" />
              </IconWrapper>
              <div>
                <p className="info-label">Phone</p>
                <p className="info-text">+91 9491449044<br />+91 9100090883</p>
              </div>
            </div>

            <div className="info-row">
              <IconWrapper colorClass="icon-orange">
                <SVGIcon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  extra={<polyline points="22,6 12,13 2,6" stroke="#fff" strokeWidth="2" fill="none" />} />
              </IconWrapper>
              <div>
                <p className="info-label">Email</p>
                <p className="info-text">info@vikshanamatrimony.com</p>
              </div>
            </div>

            <div className="info-row">
              <IconWrapper colorClass="icon-purple">
                <SVGIcon d="" extra={
                  <>
                    <circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="2" fill="none" />
                    <polyline points="12,6 12,12 16,14" stroke="#fff" strokeWidth="2" fill="none" />
                  </>
                } />
              </IconWrapper>
              <div>
                <p className="info-label">Working Hours</p>
                <p className="info-text">Monday - Saturday: 10:00 AM - 7:00 PM<br />Sunday: Holiday</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <div className="form-title">
              <svg width="20" height="20" fill="none" stroke="#3b82f6" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Send Us a Message
            </div>

            <div className="form-row">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" name="name"
                  placeholder="Enter your name" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email"
                  placeholder="Enter your email" value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: 14 }}>
              <label className="form-label">Phone Number</label>
              <input className="form-input" type="tel" name="phone"
                placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Your Message</label>
              <textarea className="form-textarea" name="message"
                placeholder="How can we help you?" value={form.message} onChange={handleChange} />
            </div>

            <button className="btn-send" onClick={handleSubmit}>Send Message</button>
          </div>

        </div>
      </div>
    </>
  );
}