import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Heart,
  HeartHandshake,
  LockKeyhole,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";

const profiles = [
  {
    name: "Ananya",
    age: 27,
    details: "Bhubaneswar · Software Engineer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=720&q=85",
    label: "Recently joined",
  },
  {
    name: "Sourav",
    age: 29,
    details: "Cuttack · Product Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=720&q=85",
    label: "Verified profile",
  },
  {
    name: "Madhumita",
    age: 26,
    details: "Puri · Doctor",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=720&q=85",
    label: "Premium member",
  },
];

const faqs = [
  {
    question: "How do I get started on OdiaBandhan?",
    answer:
      "Create your profile in a few simple steps, add the details that matter to you, and start discovering compatible Odia matches.",
  },
  {
    question: "Are profiles verified?",
    answer:
      "We use mobile verification and profile checks to help keep our community genuine. You can also look for the verified badge on member profiles.",
  },
  {
    question: "Can my family help me find a match?",
    answer:
      "Absolutely. You can create a profile for yourself or a family member and explore matches together, at your own pace.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="OdiaBandhan home">
      <img className="brand-logo" src="/assets/images/odiaBandhanLogo.webp" alt="" />
    </a>
  );
}

function SignupForm() {
  const [profileFor, setProfileFor] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!profileFor || !name.trim() || !/^\d{10}$/.test(phone)) {
      setError("Please complete all fields with a valid 10-digit mobile number.");
      setMessage("");
      return;
    }
    setError("");
    setMessage(`Lovely, ${name.trim()}! You’re ready for the next step.`);
  }

  return (
    <form className="signup-card" onSubmit={submit}>
      <div className="form-heading">
        <span className="form-kicker"><Sparkles size={14} /> A little closer to forever</span>
        <h2>Begin your story</h2>
        <p>Join a community that feels like home.</p>
      </div>
      <label className="field-label" htmlFor="profile-for">I’m creating a profile for</label>
      <div className="select-wrap">
        <select
          id="profile-for"
          className="form-select"
          value={profileFor}
          onChange={(event) => setProfileFor(event.target.value)}
        >
          <option value="">Select profile</option>
          <option>Myself</option>
          <option>My son</option>
          <option>My daughter</option>
          <option>My brother</option>
          <option>My sister</option>
          <option>A relative or friend</option>
        </select>
        <ChevronDown size={17} aria-hidden="true" />
      </div>
      <label className="field-label" htmlFor="full-name">Your name</label>
      <input
        id="full-name"
        className="form-control"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <label className="field-label" htmlFor="mobile-number">Mobile number</label>
      <div className="phone-input">
        <span>+91</span>
        <input
          id="mobile-number"
          className="form-control"
          type="tel"
          inputMode="numeric"
          maxLength="10"
          placeholder="10-digit mobile number"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
        />
      </div>
      <p className="privacy-note"><LockKeyhole size={13} /> Your number stays private. We’ll never share it.</p>
      {error && <p className="form-feedback form-error" role="alert">{error}</p>}
      {message && <p className="form-feedback form-success" role="status"><Check size={15} /> {message}</p>}
      <button className="btn btn-terracotta signup-submit" type="submit">
        Create free profile <ArrowRight size={17} />
      </button>
      <p className="terms-note">By continuing, you agree to our <a href="#footer">Terms</a> &amp; <a href="#footer">Privacy Policy</a>.</p>
    </form>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        Your forever might be closer than you think
        <a href="#profiles">Meet your match <ArrowRight size={13} /></a>
      </div>
      <header className="site-header">
        <nav className="navbar navbar-expand-lg container site-nav" aria-label="Main navigation">
          <Brand />
          <button
            className="navbar-toggler nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className={`navbar-collapse collapse nav-menu ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav mx-auto">
              <li className="nav-item"><a className="nav-link active" href="#home" onClick={closeMenu}>Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#profiles" onClick={closeMenu}>Find a match</a></li>
              <li className="nav-item"><a className="nav-link" href="#why-us" onClick={closeMenu}>Why OdiaBandhan</a></li>
              <li className="nav-item"><a className="nav-link" href="#stories" onClick={closeMenu}>Success stories</a></li>
            </ul>
            <div className="nav-actions">
              <a className="login-link" href="#login">Log in</a>
              <a className="btn btn-outline-terracotta nav-join" href="#signup">Join free <ArrowRight size={15} /></a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span /> ROOTED IN ODIA. MADE FOR YOUR TOMORROW.</div>
              <h1>Somewhere,<br />your <em>someone</em><br />is waiting.</h1>
              <p className="hero-intro">Meet someone who understands your roots, shares your values, and makes every little thing feel like home.</p>
              <div className="hero-actions">
                <a className="btn btn-terracotta btn-lg" href="#signup">Find your person <ArrowRight size={18} /></a>
                <a className="story-link" href="#stories"><span className="play-icon">▶</span> Hear their stories</a>
              </div>
              <div className="hero-social-proof">
                <div className="avatar-stack" aria-hidden="true">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=75" alt="" />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=75" alt="" />
                  <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=80&q=75" alt="" />
                  <span>+</span>
                </div>
                <div><strong>Good things begin here</strong><small>Join thousands of Odia families</small></div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo">
                <img
                  src="/assets/images/ob1.webp"
                  alt="A couple sharing a joyful wedding moment"
                />
              </div>
              <div className="photo-shade" />
              <div className="hero-caption">
                <span className="caption-heart"><Heart size={17} fill="currentColor" /></span>
                <div><small>Two hearts. One beautiful beginning.</small><strong>Made for each other, made for life.</strong></div>
              </div>
              <div className="floating-match">
                <span className="match-icon"><HeartHandshake size={20} /></span>
                <span><strong>Real people, real stories</strong><small>Your kind of connection</small></span>
                <BadgeCheck size={17} className="match-check" />
              </div>
              <div className="hero-stamp"><span>ODIA</span><Heart size={21} /><span>BANDHAN</span></div>
              <a className="scroll-cue" href="#why-us" aria-label="Scroll to discover"><ArrowDown size={16} /></a>
            </div>

            <div className="signup-anchor" id="signup"><SignupForm /></div>
          </div>
          <div className="hero-bottom-wash" />
        </section>

        <section className="trust-strip" aria-label="OdiaBandhan community highlights">
          <div className="container trust-grid">
            <div className="trust-item">
              <span className="trust-icon"><UsersRound size={23} /></span>
              <div><strong>Made for our community</strong><small>Odia hearts, shared values</small></div>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><BadgeCheck size={23} /></span>
              <div><strong>Profiles that feel real</strong><small>Verified members, genuine intent</small></div>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><ShieldCheck size={23} /></span>
              <div><strong>Your privacy comes first</strong><small>Connect on your own terms</small></div>
            </div>
          </div>
        </section>

        <section className="section why-section" id="why-us">
          <div className="container">
            <div className="section-heading text-center">
              <span className="eyebrow centered"><span /> A MATCH THAT MEANS MORE</span>
              <h2>More than a match.<br /><em>A feeling of belonging.</em></h2>
              <p>Because finding your person should feel personal, familiar, and wonderfully you.</p>
            </div>
            <div className="row g-4 value-grid">
              <div className="col-md-4">
                <article className="value-card">
                  <span className="value-number">01</span>
                  <span className="value-icon"><Heart size={22} /></span>
                  <h3>Odia at heart</h3>
                  <p>Find someone who gets the traditions, little rituals, and big family moments that make life yours.</p>
                  <a href="#profiles">Discover your community <ArrowRight size={15} /></a>
                </article>
              </div>
              <div className="col-md-4">
                <article className="value-card value-card-featured">
                  <span className="value-number">02</span>
                  <span className="value-icon"><ShieldCheck size={22} /></span>
                  <h3>Trust, from the start</h3>
                  <p>Thoughtful verification and privacy controls help you connect with confidence and peace of mind.</p>
                  <a href="#how-it-works">See how it works <ArrowRight size={15} /></a>
                </article>
              </div>
              <div className="col-md-4">
                <article className="value-card">
                  <span className="value-number">03</span>
                  <span className="value-icon"><Sparkles size={22} /></span>
                  <h3>Your kind of person</h3>
                  <p>Share what matters to you and find a connection shaped around your values, not just a checklist.</p>
                  <a href="#signup">Start your search <ArrowRight size={15} /></a>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="profiles-section section" id="profiles">
          <div className="container">
            <div className="profiles-heading">
              <div>
                <span className="eyebrow"><span /> YOUR NEXT CHAPTER COULD START HERE</span>
                <h2>People you might <em>just click with.</em></h2>
                <p>A few lovely people from our Odia community.</p>
              </div>
              <a className="btn btn-outline-terracotta browse-all" href="#signup"><Search size={16} /> Explore all profiles</a>
            </div>
            <div className="row g-4">
              {profiles.map((profile) => (
                <div className="col-md-4" key={profile.name}>
                  <article className="profile-card">
                    <div className="profile-image">
                      <img src={profile.image} alt={`${profile.name}, ${profile.age}`} loading="lazy" />
                      <span className="profile-badge"><BadgeCheck size={13} /> {profile.label}</span>
                      <button className="save-profile" type="button" aria-label={`Save ${profile.name}'s profile`}><Heart size={17} /></button>
                    </div>
                    <div className="profile-info">
                      <div><h3>{profile.name}, {profile.age}</h3><span className="online-dot">Open to meaningful connections</span></div>
                      <p>{profile.details}</p>
                      <a href="#signup" aria-label={`View ${profile.name}'s profile`}><ArrowRight size={18} /></a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
            <p className="profile-disclaimer">Illustrative profiles shown for design preview.</p>
          </div>
        </section>

        <section className="how-section section" id="how-it-works">
          <div className="container how-layout">
            <div className="how-copy">
              <span className="eyebrow"><span /> EASY DOES IT</span>
              <h2>Three little steps.<br /><em>One big beginning.</em></h2>
              <p>There’s no rush. Just a simple, thoughtful way to meet someone who feels right.</p>
              <a className="btn btn-terracotta" href="#signup">Create your free profile <ArrowRight size={17} /></a>
            </div>
            <div className="steps-list">
              <article className="step-row">
                <span className="step-count">01</span>
                <span className="step-icon"><UsersRound size={21} /></span>
                <div><h3>Tell us a little about you</h3><p>Share the basics and what you’re hoping to find.</p></div>
              </article>
              <article className="step-row">
                <span className="step-count">02</span>
                <span className="step-icon"><Search size={21} /></span>
                <div><h3>Explore your kind of people</h3><p>Discover profiles that fit what matters to you.</p></div>
              </article>
              <article className="step-row">
                <span className="step-count">03</span>
                <span className="step-icon"><HeartHandshake size={21} /></span>
                <div><h3>Start a conversation</h3><p>When it feels right, take that first lovely step.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="story-section section" id="stories">
          <div className="container story-layout">
            <div className="story-image-wrap">
              <img
                src="/assets/images/ob2.webp"
                alt="A newly married couple celebrating together"
                loading="lazy"
              />
              <div className="story-photo-note"><Heart size={15} fill="currentColor" /> A beginning worth remembering</div>
              <span className="story-decoration">ସୁଖର<br />ସାଥୀ</span>
            </div>
            <div className="story-content">
              <span className="eyebrow"><span /> THE BEST STORIES ARE SHARED</span>
              <h2>From “hello”<br />to <em>“home.”</em></h2>
              <blockquote>“It felt different from the first conversation. We understood each other’s families, our traditions, and the little things that matter. It just felt like coming home.”</blockquote>
              <div className="story-byline"><span className="byline-heart"><Heart size={16} fill="currentColor" /></span><div><strong>Ritika &amp; Abhishek</strong><small>Bhubaneswar · Together since 2024</small></div></div>
              <a className="text-link" href="#signup">Your story could be next <ArrowRight size={16} /></a>
              <div className="story-controls"><span className="story-progress"><i /></span><span>01 <b>/</b> 03</span><button aria-label="Next story" type="button"><ArrowRight size={17} /></button></div>
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="container faq-layout">
            <div className="faq-heading">
              <span className="eyebrow"><span /> A FEW THINGS YOU MAY WONDER</span>
              <h2>Good questions.<br /><em>Honest answers.</em></h2>
              <p>Still curious? We’re always here to help you feel at ease.</p>
              <a className="text-link" href="mailto:hello@odiabandhan.com">Talk to our team <ArrowRight size={16} /></a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={faq.question}>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{faq.question}</span><span className="faq-plus">{openFaq === index ? "−" : "+"}</span>
                  </button>
                  {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta-inner">
            <div className="cta-flower"><Heart size={27} /></div>
            <span className="eyebrow centered"><span /> YOUR NEXT CHAPTER IS YOURS TO BEGIN</span>
            <h2>Ready to meet your <em>kind of forever?</em></h2>
            <p>Take the first step. We’ll be right here for the rest.</p>
            <a className="btn btn-cream btn-lg" href="#signup">Join OdiaBandhan — it’s free <ArrowRight size={18} /></a>
            <small><LockKeyhole size={13} /> Private by design. Made with care.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>Bringing Odia hearts closer, one meaningful connection at a time.</p>
              <div className="social-links"><a href="#instagram" aria-label="Instagram">ig</a><a href="#facebook" aria-label="Facebook">f</a><a href="#youtube" aria-label="YouTube">▶</a></div>
            </div>
            <div className="footer-links">
              <div><strong>Explore</strong><a href="#profiles">Find a match</a><a href="#why-us">Why OdiaBandhan</a><a href="#stories">Success stories</a></div>
              <div><strong>Good to know</strong><a href="#faq">FAQs</a><a href="#footer">Privacy policy</a><a href="#footer">Terms of use</a></div>
              <div><strong>Say hello</strong><a href="mailto:hello@odiabandhan.com">hello@odiabandhan.com</a><a href="tel:+919000000000">+91 90000 00000</a><span>Odisha, India</span></div>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} OdiaBandhan. Made with <Heart size={12} fill="currentColor" /> for every new beginning.</span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}

export default App;
