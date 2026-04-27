import React from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

  .steps-root {
    font-family: 'DM Sans', sans-serif;
    background: linear-gradient(160deg, #fff5f5 0%, #fff0f8 40%, #f0f5ff 100%);
    min-height: 100vh;
  }

  /* Navbar */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 40px; background: #f5f0eb; border-bottom: 1px solid #e0d8d0;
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
  .nav-btns { display: flex; gap: 10px; }
  .btn-register { background: #22c55e; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
  .btn-admin    { background: #e8a020; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
  .btn-login    { background: #3b82f6; color: #fff; border: none; padding: 9px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }

  /* Hero */
  .hero { text-align: center; padding: 52px 40px 16px; }
  .eyebrow { font-size: 12px; font-weight: 600; letter-spacing: 4px; color: #888; text-transform: uppercase; margin: 0 0 14px; }
  .headline { font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 700; color: #1a1a1a; margin: 0 0 14px; line-height: 1.2; }
  .headline span { color: #e8a020; }
  .subline { font-size: 15px; color: #666; margin: 0 auto; max-width: 480px; }

  /* Steps */
  .steps-row {
    display: flex; justify-content: center; gap: 0;
    padding: 44px 40px 52px; max-width: 1100px; margin: 0 auto;
  }
  .step {
    display: flex; flex-direction: column; align-items: center;
    text-align: center; flex: 1; position: relative; padding: 0 12px;
  }
  .step:not(:last-child)::after {
    content: ''; position: absolute; top: 60px; right: -12px;
    width: 24px; height: 2px;
    background: linear-gradient(90deg, #ddd, #bbb); z-index: 0;
  }
  .circle-wrap { position: relative; margin-bottom: 18px; }
  .circle {
    width: 120px; height: 120px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    position: relative; z-index: 1;
  }
  .c1 { background: linear-gradient(135deg, #ff9a3c, #ff5f1f); }
  .c2 { background: linear-gradient(135deg, #ff5fa0, #d81b60); }
  .c3 { background: linear-gradient(135deg, #9b59b6, #6c3483); }
  .c4 { background: linear-gradient(135deg, #2980b9, #1a5276); }
  .c5 { background: linear-gradient(135deg, #1abc9c, #0e8a6e); }
  .badge {
    position: absolute; bottom: 2px; right: 2px;
    width: 26px; height: 26px; border-radius: 50%;
    background: #fff; border: 2px solid #fff;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 700; z-index: 2;
  }
  .b1 { color: #ff6b1f; } .b2 { color: #d81b60; }
  .b3 { color: #7d3c98; } .b4 { color: #1a5276; } .b5 { color: #0e8a6e; }
  .step-label { font-size: 20px; font-weight: 700; margin: 0 0 10px; }
  .l1 { color: #e8820c; } .l2 { color: #d81b60; }
  .l3 { color: #7d3c98; } .l4 { color: #1a5276; } .l5 { color: #0e8a6e; }
  .step-desc { font-size: 13px; color: #555; line-height: 1.6; max-width: 160px; margin: 0 auto; }
`;

const steps = [
  {
    circle: "c1", badge: "b1", label: "Sign Up", labelClass: "l1",
    desc: "Register for free & create your Matrimony Profile with complete details",
    icon: (
      <svg width="48" height="48" fill="none" stroke="#fff" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="22" y1="11" x2="16" y2="11" />
      </svg>
    ),
  },
  {
    circle: "c2", badge: "b2", label: "Connect", labelClass: "l2",
    desc: "Browse & connect with verified matches that suit your preferences",
    icon: (
      <svg width="48" height="48" fill="none" stroke="#fff" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    circle: "c3", badge: "b3", label: "Interact", labelClass: "l3",
    desc: "Become a Premium Member & start meaningful conversations",
    icon: (
      <svg width="48" height="48" fill="none" stroke="#fff" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        <circle cx="9" cy="10" r="1" fill="#fff" stroke="none" />
        <circle cx="12" cy="10" r="1" fill="#fff" stroke="none" />
        <circle cx="15" cy="10" r="1" fill="#fff" stroke="none" />
      </svg>
    ),
  },
  {
    circle: "c4", badge: "b4", label: "Build Trust", labelClass: "l4",
    desc: "Share interests, know each other better & build a strong connect",
    icon: (
      <svg width="48" height="48" fill="none" stroke="#fff" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9,12 11,14 15,10" />
      </svg>
    ),
  },
  {
    circle: "c5", badge: "b5", label: "Find Forever", labelClass: "l5",
    desc: "Find your perfect match and take the next step towards forever",
    icon: (
      <svg width="48" height="48" fill="none" stroke="#fff" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
      </svg>
    ),
  },
];

export default function WeddingSteps() {
  return (
    <>
      <style>{styles}</style>
      <div className="steps-root">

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
          <p className="eyebrow">Begin your journey</p>
          <h1 className="headline">
            The Wedding Chapter <span>Starts Here...</span>
          </h1>
          <p className="subline">
            Your journey to a beautiful marriage starts with five simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="steps-row">
          {steps.map((step, i) => (
            <div className="step" key={i}>
              <div className="circle-wrap">
                <div className={`circle ${step.circle}`}>
                  {step.icon}
                </div>
                <div className={`badge ${step.badge}`}>{i + 1}</div>
              </div>
              <p className={`step-label ${step.labelClass}`}>{step.label}</p>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}




// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

//   .sp-root { font-family: 'DM Sans', sans-serif; background: #fff; min-height: 100vh; }

//   /* Navbar */
//   .sp-nav {
//     display: flex; align-items: center; justify-content: space-between;
//     padding: 12px 40px; background: #f5f0eb; border-bottom: 1px solid #e0d8d0;
//   }
//   .sp-nav-logo { display: flex; align-items: center; gap: 10px; }
//   .sp-logo-icon {
//     width: 34px; height: 34px; border-radius: 50%;
//     background: linear-gradient(135deg, #c8a04a, #e8c068);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 16px; font-weight: 700; color: #fff;
//     font-family: 'Playfair Display', serif;
//   }
//   .sp-logo-text { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: #1a1a1a; }
//   .sp-logo-text span { color: #c8392b; }
//   .sp-nav-links { display: flex; gap: 28px; }
//   .sp-nav-links a { font-size: 13px; font-weight: 500; color: #333; text-decoration: none; cursor: pointer; }
//   .sp-nav-btns { display: flex; gap: 8px; }
//   .sp-btn-r { background: #22c55e; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
//   .sp-btn-a { background: #e8a020; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
//   .sp-btn-l { background: #3b82f6; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }

//   /* Hero */
//   .sp-hero { text-align: center; padding: 36px 40px 0; }
//   .sp-hero h1 { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; color: #1a1a1a; margin: 0 0 12px; }
//   .sp-hero p { font-size: 14px; color: #4a7fc1; font-weight: 600; line-height: 1.7; margin: 0 auto; max-width: 540px; }

//   /* Diagram */
//   .sp-diagram {
//     position: relative; width: 680px; height: 580px;
//     margin: 20px auto 40px;
//   }

//   /* Rainbow ring */
//   .sp-ring-svg {
//     position: absolute; left: 50%; top: 50%;
//     transform: translate(-50%, -50%);
//     width: 200px; height: 200px;
//   }

//   /* Center */
//   .sp-center {
//     position: absolute; left: 50%; top: 50%;
//     transform: translate(-50%, -50%);
//     width: 110px; height: 110px; border-radius: 50%;
//     background: #fff; border: 1px solid #eee;
//     display: flex; flex-direction: column; align-items: center;
//     justify-content: center; gap: 4px; z-index: 2;
//   }
//   .sp-center svg { width: 28px; height: 28px; }
//   .sp-center span { font-size: 13px; font-weight: 600; color: #555; }

//   /* Nodes */
//   .sp-node {
//     position: absolute; display: flex; flex-direction: column;
//     text-align: center; width: 160px;
//   }
//   .sp-node-circle {
//     width: 48px; height: 48px; border-radius: 50%;
//     display: flex; align-items: center; justify-content: center;
//     color: #fff; font-size: 18px; font-weight: 700;
//     margin-bottom: 6px; flex-shrink: 0;
//   }
//   .sp-node-title { font-size: 12px; font-weight: 700; margin: 0 0 4px; font-style: italic; }
//   .sp-node-desc { font-size: 11px; color: #555; line-height: 1.5; margin: 0; }

//   /* Positions */
//   .sp-n1 { top: 10px; left: 50%; transform: translateX(-50%); align-items: center; }
//   .sp-n2 { top: 80px; right: 20px; align-items: flex-start; text-align: left; }
//   .sp-n3 { top: 280px; right: 10px; align-items: flex-start; text-align: left; }
//   .sp-n4 { bottom: 60px; right: 80px; align-items: flex-start; text-align: left; }
//   .sp-n5 { bottom: 60px; left: 80px; align-items: flex-end; text-align: right; }
//   .sp-n6 { top: 280px; left: 10px; align-items: flex-end; text-align: right; }
//   .sp-n7 { top: 80px; left: 20px; align-items: flex-end; text-align: right; }
// `;

// const steps = [
//   {
//     pos: "sp-n1", color: "#e63946",
//     title: "To nourish each other",
//     desc: "The first vow promises to provide for and nourish each other through life's journey.",
//   },
//   {
//     pos: "sp-n2", color: "#f4a261",
//     title: "To grow together in strength",
//     desc: "The couple vows to develop physical, mental, and spiritual strength together.",
//   },
//   {
//     pos: "sp-n3", color: "#e9a820",
//     title: "To preserve our wealth",
//     desc: "They promise to earn, save, and grow their prosperity through righteous means.",
//   },
//   {
//     pos: "sp-n4", color: "#2a9d8f",
//     title: "To share our joys & sorrows",
//     desc: "A vow to share happiness and sorrow equally, supporting each other.",
//   },
//   {
//     pos: "sp-n5", color: "#4361ee",
//     title: "To care for our children",
//     desc: "They promise to nurture and raise their children with love and good values.",
//   },
//   {
//     pos: "sp-n6", color: "#7209b7",
//     title: "To be together forever",
//     desc: "A sacred promise to remain together in every season of life.",
//   },
//   {
//     pos: "sp-n7", color: "#9d4edd",
//     title: "To remain friends lifelong",
//     desc: "The final vow — to be best friends, confidants, and soulmates forever.",
//   },
// ];

// export default function Saptapadi() {
//   return (
//     <>
//       <style>{styles}</style>
//       <div className="sp-root">

//         {/* Navbar */}
//         <nav className="sp-nav">
//           <div className="sp-nav-logo">
//             <div className="sp-logo-icon">V</div>
//             <div className="sp-logo-text"><span>Vikshana</span> Matrimony</div>
//           </div>
//           <div className="sp-nav-links">
//             <a href="/">Home</a>
//             <a href="/about">About Us</a>
//             <a href="/contact">Contact Us</a>
//           </div>
//           <div className="sp-nav-btns">
//             <button className="sp-btn-r">Register Now</button>
//             <button className="sp-btn-a">Admin Login</button>
//             <button className="sp-btn-l">Log In</button>
//           </div>
//         </nav>

//         {/* Hero */}
//         <div className="sp-hero">
//           <h1>Saptapadi — The Seven Sacred Steps</h1>
//           <p>
//             In Hindu tradition, the bride and groom take seven steps together around the sacred fire,
//             each step signifying a lifelong vow to one another.
//           </p>
//         </div>

//         {/* Diagram */}
//         <div className="sp-diagram">

//           {/* Rainbow ring */}
//           <svg className="sp-ring-svg" viewBox="0 0 200 200">
//             <defs>
//               <linearGradient id="rainbow" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%"   stopColor="#e63946" />
//                 <stop offset="14%"  stopColor="#f4a261" />
//                 <stop offset="28%"  stopColor="#e9c46a" />
//                 <stop offset="42%"  stopColor="#2a9d8f" />
//                 <stop offset="57%"  stopColor="#4361ee" />
//                 <stop offset="71%"  stopColor="#7209b7" />
//                 <stop offset="85%"  stopColor="#e63946" />
//                 <stop offset="100%" stopColor="#f4a261" />
//               </linearGradient>
//             </defs>
//             <circle cx="100" cy="100" r="88" fill="none" stroke="url(#rainbow)" strokeWidth="14" />
//           </svg>

//           {/* Center circle */}
//           <div className="sp-center">
//             <svg viewBox="0 0 24 24" fill="#e63946" stroke="none">
//               <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
//             </svg>
//             <span>Saptapadi</span>
//           </div>

//           {/* Seven step nodes */}
//           {steps.map((step, i) => (
//             <div className={`sp-node ${step.pos}`} key={i}>
//               <div className="sp-node-circle" style={{ background: step.color }}>
//                 {i + 1}
//               </div>
//               <p className="sp-node-title" style={{ color: step.color }}>{step.title}</p>
//               <p className="sp-node-desc">{step.desc}</p>
//             </div>
//           ))}

//         </div>
//       </div>
//     </>
//   );
// }