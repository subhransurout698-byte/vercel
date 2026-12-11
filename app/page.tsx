
"use client";

import { useState } from "react";
import {
  Menu, X, ArrowRight, GraduationCap, BookOpen,
  Cpu, Building2, FlaskConical, Users, Phone,
  Mail, MapPin, ChevronRight, Send, Globe
} from "lucide-react";

const courses = [
  { name: "Computer Science & Engineering", short: "CSE", seats: 120, icon: Cpu, desc: "Software development, AI, data science and modern computing." },
  { name: "Computer Science & Engineering (AI)", short: "CSE (AI)", seats: 60, icon: Cpu, desc: "Artificial intelligence, machine learning and intelligent systems." },
  { name: "Electrical & Computer Engineering", short: "ECE", seats: 60, icon: FlaskConical, desc: "Electrical systems, computing and emerging technologies." },
  { name: "Electrical Engineering", short: "EE", seats: 60, icon: Building2, desc: "Power systems, electrical machines and automation." },
  { name: "Mechanical Engineering", short: "ME", seats: 60, icon: Building2, desc: "Design, manufacturing and mechanical innovation." },
  { name: "Civil Engineering", short: "CE", seats: 60, icon: Building2, desc: "Infrastructure, construction and sustainable development." },
];

const notices = [
  "CSE Industrial Visit – ITR (DRDO), Chandipur, Balasore",
  "Assistant Academic Coordinator",
  "Admission Enquiry – Academic Session",
  "Internal Quality Assurance Cell",
  "Student Induction Program",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Academics", "#academics"],
    ["Facilities", "#facilities"],
    ["Notices", "#notices"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      {/* Top information bar */}
      <div className="topbar">
        <span><Mail size={14}/> info@jec.edu.in</span>
        <span><Phone size={14}/> +91 9692611352</span>
        <span className="top-location"><MapPin size={14}/> Balasore, Odisha</span>
      </div>

      {/* Header */}
      <header className="header">
        <a href="#home" className="brand">
          <div className="logo">
            <GraduationCap size={31}/>
            <span>JEC</span>
          </div>
          <div>
            <strong>JHADESWAR ENGINEERING COLLEGE</strong>
            <small>Approved by AICTE | Affiliated to BPUT, Odisha</small>
          </div>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#admission">Apply Now <ArrowRight size={15}/></a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-overlay"/>
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO JHADESWAR ENGINEERING COLLEGE</span>
          <h1>Engineering a<br/><span>Brighter Future.</span></h1>
          <p>
            Empowering young minds through quality technical education,
            innovation, research and practical learning.
          </p>
          <div className="hero-buttons">
            <a href="#academics" className="btn-primary">
              Explore Programs <ArrowRight size={18}/>
            </a>
            <a href="#about" className="btn-outline">Discover JEC</a>
          </div>
          <div className="hero-note">
            <span className="hero-dot"/> Admissions and enquiries open
          </div>
        </div>
        <div className="hero-bottom">
          <span>JHADESWAR EDUCATIONAL TRUST</span>
          <span>ESTABLISHED 2025</span>
          <span>BALASORE, ODISHA</span>
        </div>
      </section>

      {/* Intro */}
      <section className="intro section" id="about">
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000"
            alt="University campus building"
          />
          <div className="image-label">
            <strong>JEC</strong>
            <span>Learning Today, Leading Tomorrow</span>
          </div>
        </div>
        <div className="intro-text">
          <span className="section-tag">ABOUT OUR INSTITUTION</span>
          <h2>Building Knowledge.<br/><span>Creating Opportunities.</span></h2>
          <p>
            Jhadeswar Engineering College, Balasore, was established in
            2025 with a vision to provide quality technical education and
            develop skilled, responsible and globally competent engineers.
          </p>
          <p>
            Managed by Jhadeswar Educational Trust, the institution
            encourages academic excellence, creativity, practical skills
            and innovation to prepare students for tomorrow's challenges.
          </p>
          <a href="https://www.jec.edu.in/about" target="_blank" className="text-link">
            Read More About JEC <ArrowRight size={17}/>
          </a>
        </div>
      </section>

      {/* Highlights */}
      <section className="highlights">
        <div><GraduationCap/><strong>2025</strong><span>Established</span></div>
        <div><BookOpen/><strong>6</strong><span>B.Tech Programs</span></div>
        <div><Building2/><strong>AICTE</strong><span>Approved Institution</span></div>
        <div><Globe/><strong>BPUT</strong><span>University Affiliation</span></div>
      </section>

      {/* Academics */}
      <section className="section academics" id="academics">
        <div className="section-heading">
          <span className="section-tag">ACADEMIC EXCELLENCE</span>
          <h2>Explore Our <span>Programs</span></h2>
          <p>Discover engineering disciplines designed for a changing world.</p>
        </div>
        <div className="course-grid">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <article className="course-card" key={course.short}>
                <div className="course-icon"><Icon size={27}/></div>
                <span className="course-seats">{course.seats} seats*</span>
                <h3>{course.name}</h3>
                <p>{course.desc}</p>
                <a href="#admission">Enquire Now <ChevronRight size={17}/></a>
              </article>
            );
          })}
        </div>
        <small className="disclaimer">*Published intake figures should be verified against the current academic approval.</small>
      </section>

      {/* Facilities */}
      <section className="facilities" id="facilities">
        <div className="section facility-heading">
          <span className="section-tag">CAMPUS EXPERIENCE</span>
          <h2>Learn. Explore. <span>Innovate.</span></h2>
          <p>Developing practical knowledge through modern learning environments.</p>
          <div className="facility-grid">
            <article>
              <img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700" alt="Engineering laboratory"/>
              <div><FlaskConical/><h3>Advanced Laboratories</h3><p>Hands-on learning and practical experimentation.</p></div>
            </article>
            <article>
              <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700" alt="Library"/>
              <div><BookOpen/><h3>Library & Learning</h3><p>A supportive environment for study and research.</p></div>
            </article>
            <article>
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700" alt="Students collaborating"/>
              <div><Users/><h3>Student Development</h3><p>Building communication and leadership skills.</p></div>
            </article>
          </div>
        </div>
      </section>

      {/* Innovation */}
      <section className="innovation">
        <div>
          <span className="section-tag">FUTURE-READY EDUCATION</span>
          <h2>Innovation for<br/>Tomorrow's World.</h2>
          <p>
            JEC aims to develop future-focused learning and Centres of
            Excellence in AI & ML, IoT, Robotics, Drone Technology,
            Cyber Security, EV technology and renewable energy.
          </p>
          <a href="#contact" className="btn-primary">Connect With Us <ArrowRight size={18}/></a>
        </div>
        <div className="innovation-image">
          <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900" alt="Robotics and technology"/>
        </div>
      </section>

      {/* Notices */}
      <section className="section notices" id="notices">
        <div className="section-heading">
          <span className="section-tag">STAY INFORMED</span>
          <h2>Latest <span>Announcements</span></h2>
        </div>
        <div className="notice-list">
          {notices.map((notice, i) => (
            <a key={notice} href="https://www.jec.edu.in/notice" target="_blank" className="notice">
              <div className="notice-number">0{i+1}</div>
              <div><small>COLLEGE ANNOUNCEMENT</small><h3>{notice}</h3></div>
              <ArrowRight/>
            </a>
          ))}
        </div>
        <a href="https://www.jec.edu.in/notice" className="text-link" target="_blank">
          View All Notices <ArrowRight size={17}/>
        </a>
      </section>

      {/* Admission */}
      <section className="admission" id="admission">
        <div className="admission-info">
          <span className="section-tag">YOUR JOURNEY STARTS HERE</span>
          <h2>Take the First Step<br/>Towards Your <span>Future.</span></h2>
          <p>
            Interested in studying at Jhadeswar Engineering College?
            Send us your enquiry and our admissions team can assist you.
          </p>
          <div className="admission-contact">
            <Phone/> +91 9692611352
          </div>
          <div className="admission-contact">
            <Mail/> info@jec.edu.in
          </div>
        </div>
        <form className="admission-form" onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}>
          <h3>Admission Enquiry</h3>
          <p>Fill in your details to express your interest.</p>
          {submitted ? (
            <div className="success">
              Thank you! Your details have been entered.
              Please contact the college directly to submit your enquiry.
            </div>
          ) : (
            <>
              <label>Full Name</label>
              <input required placeholder="Enter your full name"/>
              <label>Email Address</label>
              <input required type="email" placeholder="Enter your email"/>
              <label>Mobile Number</label>
              <input required type="tel" pattern="[0-9+ ]{10,15}" placeholder="Enter your mobile number"/>
              <label>Interested Program</label>
              <select required defaultValue="">
                <option value="" disabled>Select a department</option>
                {courses.map(c => <option key={c.short}>{c.name}</option>)}
              </select>
              <button className="btn-primary submit-btn" type="submit">
                Submit Enquiry <Send size={17}/>
              </button>
            </>
          )}
          <small>Note: This is a front-end demonstration form and does not transmit information.</small>
        </form>
      </section>

      {/* Contact */}
      <section className="section contact" id="contact">
        <div className="section-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>We'd Love to <span>Hear From You.</span></h2>
        </div>
        <div className="contact-grid">
          <div><MapPin/><h3>Visit Our Campus</h3><p>Barchhikhunta, Indian Oil Road, Near Birla Tyres, Balasore, Odisha – 756056</p></div>
          <div><Phone/><h3>Call Us</h3><p>+91 9692611352<br/>+91 8144079277</p></div>
          <div><Mail/><h3>Email Us</h3><p>info@jec.edu.in</p></div>
        </div>
        <iframe
          title="Jhadeswar Engineering College Location"
          src="https://maps.google.com/maps?q=Jhadeswar%20Engineering%20College%20Balasore&t=&z=14&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          className="map"
        />
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo"><GraduationCap/><span>JEC</span></div>
            <h3>JHADESWAR ENGINEERING COLLEGE</h3>
            <p>Inspiring innovation, knowledge and excellence in engineering education.</p>
          </div>
          <div><h3>Quick Links</h3>{links.map(([label, href])=><a key={label} href={href}>{label}</a>)}</div>
          <div><h3>Important Links</h3>
            <a href="https://www.jec.edu.in/" target="_blank">Official Website</a>
            <a href="https://www.jec.edu.in/admission" target="_blank">Admissions</a>
            <a href="https://www.jec.edu.in/notice" target="_blank">Notices</a>
            <a href="https://www.bput.ac.in/" target="_blank">BPUT</a>
          </div>
        </div>
        <div className="copyright">
          © 2026 Jhadeswar Engineering College. All Rights Reserved.
          <span>Designed with care for JEC.</span>
        </div>
      </footer>
    </main>
  );
}
