import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Send,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";

const benefits = [
  {
    title: "Free internship opportunity",
    description: "No fees or hidden charges—apply directly and start learning.",
    icon: Sparkles,
  },
  {
    title: "Stipend-supported placements",
    description: "Get matched with roles that offer stipend support.",
    icon: Wallet,
  },
  {
    title: "Completion certificate",
    description: "Earn a recognized certificate upon finishing your internship.",
    icon: Award,
  },
  {
    title: "Practical exposure with guidance",
    description: "Hands-on project work with continuous team mentorship.",
    icon: Compass,
  },
];

const steps = [
  {
    number: "1",
    title: "Submit your details",
    description: "Complete the quick application form in under 2 minutes.",
    icon: Send,
  },
  {
    number: "2",
    title: "Quick team review",
    description: "Our team reviews your profile and area of interest.",
    icon: ClipboardCheck,
  },
  {
    number: "3",
    title: "Get connected",
    description: "We reach out with suitable internship opportunities.",
    icon: Users,
  },
];

export default function InternshipApplication() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    toast.success("Your internship application has been received.");
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sz-internship-page">
      <style>{`
        .sz-internship-page {
          background-color: #f8fafc;
          color: #0b1b33;
          font-family: inherit;
        }

        /* 1. Hero Section */
        .sz-int-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #0b1b33 0%, #102a4c 55%, #0d4a5a 100%);
          color: #ffffff;
          padding: 5.5rem 1.25rem 7.5rem;
          text-align: center;
        }
        .sz-int-hero::before,
        .sz-int-hero::after {
          content: "";
          position: absolute;
          border-radius: 9999px;
          filter: blur(72px);
          pointer-events: none;
        }
        .sz-int-hero::before {
          top: -80px;
          right: -60px;
          width: 340px;
          height: 340px;
          background: rgba(6, 182, 212, 0.2);
        }
        .sz-int-hero::after {
          bottom: -60px;
          left: -60px;
          width: 300px;
          height: 300px;
          background: rgba(20, 184, 166, 0.16);
        }
        .sz-int-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 780px;
          margin: 0 auto;
        }
        .sz-int-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 1.1rem;
          border-radius: 9999px;
          background: rgba(6, 182, 212, 0.14);
          border: 1px solid rgba(34, 211, 238, 0.38);
          color: #67e8f9;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }
        .sz-int-hero h1 {
          font-size: clamp(2.25rem, 5vw, 3.75rem);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 1.25rem;
          color: #ffffff;
        }
        .sz-int-hero h1 em {
          font-style: normal;
          background: linear-gradient(90deg, #67e8f9, #2dd4bf);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .sz-int-hero p {
          font-size: 1.075rem;
          line-height: 1.65;
          color: #cbd5e1;
          max-width: 640px;
          margin: 0 auto 2.25rem;
        }
        .sz-int-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.9rem;
        }
        .sz-int-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 1.85rem;
          border-radius: 0.75rem;
          border: none;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 700;
          color: #0b1b33;
          background: linear-gradient(135deg, #22d3ee 0%, #14b8a6 100%);
          box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .sz-int-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -5px rgba(34, 211, 238, 0.45);
        }
        .sz-int-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 1.85rem;
          border-radius: 0.75rem;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.26);
          backdrop-filter: blur(6px);
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .sz-int-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(103, 232, 249, 0.6);
        }

        /* 2. Overlapping Benefits Grid */
        .sz-int-benefits-wrap {
          position: relative;
          z-index: 2;
          max-width: 1140px;
          margin: -4.25rem auto 0;
          padding: 0 1.25rem;
          scroll-margin-top: 90px;
        }
        .sz-int-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }
        .sz-int-benefit-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 1rem;
          padding: 1.5rem;
          box-shadow: 0 12px 30px -12px rgba(11, 27, 51, 0.12);
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .sz-int-benefit-card:hover {
          transform: translateY(-5px);
          border-color: #67e8f9;
          box-shadow: 0 20px 35px -12px rgba(6, 182, 212, 0.18);
        }
        .sz-int-icon-badge {
          width: 46px;
          height: 46px;
          border-radius: 0.75rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #ecfeff;
          color: #0891b2;
          border: 1px solid #cffafe;
          margin-bottom: 1rem;
        }
        .sz-int-benefit-card h3 {
          font-size: 1rem;
          font-weight: 700;
          color: #0b1b33;
          margin: 0 0 0.45rem;
          line-height: 1.35;
        }
        .sz-int-benefit-card p {
          font-size: 0.875rem;
          line-height: 1.55;
          color: #475569;
          margin: 0;
        }

        /* 3. Form Section (2-Column Split) */
        .sz-int-form-section {
          max-width: 1140px;
          margin: 0 auto;
          padding: 4.5rem 1.25rem 5.5rem;
          scroll-margin-top: 80px;
        }
        .sz-int-form-grid {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: 3rem;
          align-items: start;
        }
        .sz-int-aside {
          position: sticky;
          top: 6rem;
        }
        .sz-int-kicker {
          display: inline-block;
          padding: 0.3rem 0.8rem;
          border-radius: 9999px;
          background: #ecfeff;
          color: #0e7490;
          border: 1px solid #a5f3fc;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .sz-int-aside h2 {
          font-size: clamp(1.85rem, 3.2vw, 2.5rem);
          font-weight: 800;
          line-height: 1.18;
          color: #0b1b33;
          margin: 0 0 1rem;
        }
        .sz-int-aside h2 span {
          color: #0891b2;
        }
        .sz-int-aside > p {
          font-size: 1rem;
          line-height: 1.65;
          color: #475569;
          margin: 0 0 2rem;
        }
        .sz-int-steps {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }
        .sz-int-step {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }
        .sz-int-step-num {
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          background: linear-gradient(135deg, #0b1b33, #102a4c);
          color: #67e8f9;
          font-size: 0.9rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 14px -4px rgba(11, 27, 51, 0.25);
        }
        .sz-int-step h3 {
          font-size: 0.975rem;
          font-weight: 700;
          color: #0b1b33;
          margin: 0 0 0.2rem;
        }
        .sz-int-step p {
          font-size: 0.875rem;
          color: #475569;
          margin: 0;
          line-height: 1.5;
        }
        .sz-int-note {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.15rem;
          border-radius: 0.85rem;
          background: #f0f9ff;
          border: 1px solid #bae6fd;
          color: #0c4a6e;
          font-size: 0.875rem;
          font-weight: 500;
        }

        /* Form Card */
        .sz-int-form-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 1.5rem;
          padding: 2.25rem;
          box-shadow: 0 20px 45px -18px rgba(11, 27, 51, 0.1);
        }
        .sz-int-form-header {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 1.1rem;
          font-weight: 700;
          color: #0b1b33;
          padding-bottom: 1rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }
        .sz-int-form-header svg {
          color: #0891b2;
        }
        .sz-int-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.1rem;
        }
        .sz-int-field {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          margin-bottom: 1.1rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #0b1b33;
        }
        .sz-int-field input,
        .sz-int-field select,
        .sz-int-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 0.72rem 0.9rem;
          border-radius: 0.7rem;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #0b1b33;
          font-size: 0.92rem;
          font-weight: 400;
          font-family: inherit;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .sz-int-field input:focus,
        .sz-int-field select:focus,
        .sz-int-field textarea:focus {
          outline: none;
          border-color: #06b6d4;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2);
        }
        .sz-int-checkbox {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          padding: 0.95rem 1rem;
          border-radius: 0.75rem;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          margin: 0.5rem 0 1.4rem;
          cursor: pointer;
          font-size: 0.84rem;
          line-height: 1.5;
          color: #334155;
        }
        .sz-int-checkbox input {
          margin-top: 0.2rem;
          width: 16px;
          height: 16px;
          accent-color: #0891b2;
          cursor: pointer;
          flex-shrink: 0;
        }
        .sz-int-submit {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.95rem 1.5rem;
          border: none;
          border-radius: 0.85rem;
          cursor: pointer;
          font-size: 0.98rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #0b1b33 0%, #102a4c 45%, #0891b2 100%);
          box-shadow: 0 12px 24px -8px rgba(11, 27, 51, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .sz-int-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 28px -8px rgba(8, 145, 178, 0.4);
        }
        .sz-int-success {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          margin-top: 1.25rem;
          padding: 0.95rem 1.1rem;
          border-radius: 0.75rem;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          font-size: 0.9rem;
          font-weight: 600;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .sz-int-benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .sz-int-form-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .sz-int-aside {
            position: static;
          }
        }
        @media (max-width: 640px) {
          .sz-int-hero {
            padding: 4rem 1rem 6rem;
          }
          .sz-int-benefits-grid {
            grid-template-columns: 1fr;
          }
          .sz-int-form-card {
            padding: 1.5rem;
          }
          .sz-int-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>

      {/* 1. Hero Section */}
      <section className="sz-int-hero">
        <div className="sz-int-hero-inner">
          <div className="sz-int-pill">
            FREE INTERNSHIP • STIPEND SUPPORTED • CERTIFICATE
          </div>
          <h1>
            Start with
            <br />
            <em>real experience.</em>
          </h1>
          <p>
            Apply for a free internship with StaffzoneSolutions and take your
            next step with practical exposure, a stipend, mentorship, and
            certification.
          </p>
          <div className="sz-int-hero-actions">
            <button
              type="button"
              className="sz-int-btn-primary"
              onClick={() => scrollToSection("internship-apply-form")}
            >
              Apply Now <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="sz-int-btn-secondary"
              onClick={() => scrollToSection("what-you-receive")}
            >
              What You Receive
            </button>
          </div>
        </div>
      </section>

      {/* 2. What You Receive (Overlapping 4-Card Grid) */}
      <section id="what-you-receive" className="sz-int-benefits-wrap">
        <div className="sz-int-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div className="sz-int-benefit-card" key={benefit.title}>
                <div className="sz-int-icon-badge">
                  <Icon size={22} />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Application Form Section (2-Column Split) */}
      <section id="internship-apply-form" className="sz-int-form-section">
        <div className="sz-int-form-grid">
          {/* Left Side: Heading + 3-Step Guide */}
          <div className="sz-int-aside">
            <div className="sz-int-kicker">Apply now</div>
            <h2>
              Tell us where
              <br />
              <span>you want to go.</span>
            </h2>
            <p>
              Share your details and our team will review your application and
              connect with you about suitable internship opportunities.
            </p>

            <div className="sz-int-steps">
              {steps.map((step) => (
                <div className="sz-int-step" key={step.number}>
                  <div className="sz-int-step-num">{step.number}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="sz-int-note">
              <GraduationCap size={22} />
              <span>
                Open to students, fresh graduates, and aspiring professionals.
              </span>
            </div>
          </div>

          {/* Right Side: Clean White Rounded Form Card */}
          <form className="sz-int-form-card" onSubmit={handleSubmit}>
            <div className="sz-int-form-header">
              <ClipboardCheck size={20} />
              <span>Personal details</span>
            </div>

            <div className="sz-int-form-row">
              <label className="sz-int-field">
                Full name
                <input
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  required
                />
              </label>
              <label className="sz-int-field">
                Mobile number
                <input
                  name="mobile"
                  type="tel"
                  placeholder="+91 00000 00000"
                  required
                />
              </label>
            </div>

            <div className="sz-int-form-row">
              <label className="sz-int-field">
                Email address
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="sz-int-field">
                Date of birth
                <input name="dateOfBirth" type="date" required />
              </label>
            </div>

            <div className="sz-int-form-row">
              <label className="sz-int-field">
                Current location
                <input
                  name="location"
                  type="text"
                  placeholder="City, State"
                  required
                />
              </label>
              <label className="sz-int-field">
                Highest qualification
                <input
                  name="qualification"
                  type="text"
                  placeholder="e.g. B.Tech, MBA, Degree"
                  required
                />
              </label>
            </div>

            <div className="sz-int-form-row">
              <label className="sz-int-field">
                Internship time period
                <select name="duration" defaultValue="" required>
                  <option value="" disabled>
                    Select duration
                  </option>
                  <option>1 month</option>
                  <option>2 months</option>
                  <option>3 months</option>
                  <option>6 months</option>
                  <option>More than 6 months</option>
                </select>
              </label>
              <label className="sz-int-field">
                Expected joining date
                <input name="joiningDate" type="date" required />
              </label>
            </div>

            <label className="sz-int-field">
              Area of interest
              <input
                name="interest"
                type="text"
                placeholder="e.g. HR, Recruitment, Marketing, Operations"
                required
              />
            </label>

            <label className="sz-int-field">
              Other relevant information
              <textarea
                name="information"
                rows={4}
                placeholder="Tell us about your goals, skills, projects, or anything else we should know."
              />
            </label>

            <label className="sz-int-checkbox">
              <input type="checkbox" required />
              <span>
                I confirm that the information provided is accurate and I agree
                to be contacted about internship opportunities.
              </span>
            </label>

            <button type="submit" className="sz-int-submit">
              Submit internship application <ArrowRight size={17} />
            </button>

            {submitted && (
              <div className="sz-int-success" role="status">
                <CheckCircle2 size={18} /> Thank you. Our team will review your
                application and contact you soon.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
