import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bot, CircleSlash, FileSearch, FolderCheck, Hand, Highlighter, History, Layers, ListChecks, Milestone, Scale, Timer, UserCheck, Users } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { FlowRail, HeroSequence } from "@/components/audri-sequences";
import { ProductShot, productShots } from "@/components/product-shot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Audri | Claims Governance System for Insurance Industry" },
      { name: "description", content: "Same testing scope. Fewer hours. AudRI turns claims SOPs into expert-approved rules, checks closed claim files, and shows the reasoning behind each finding." },
      { property: "og:title", content: "AudRI | Claims Governance system for P&C carriers" },
      { property: "og:description", content: "Same testing scope. Fewer hours. Expert-approved rules, closed-file testing, and findings your team confirms." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.getaudri.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.getaudri.com/" }],
  }),
  component: Index,
});

const email = "mailto:contact@getaudri.com?subject=Design%20partner%20pilot";
const pillars = [
  { title: "Consistency", text: "Was your SOP applied the same way across adjusters?", icon: Scale },
  { title: "Reconstruction", text: "Can you rebuild the reasoning from the closed file?", icon: History },
  { title: "AI accountability", text: "When AI tools touch a claim, who made the call?", icon: Bot },
];
const problems = [
  { text: "Closed files are reviewed by hand.", icon: Hand },
  { text: "The adjuster bench is thinner.", icon: Users },
  { text: "The reasoning is spread across notes, documents, payments and reserve changes.", icon: Layers },
];
const capabilities = [
  { text: "Turns your SOP into rules your experts approve.", icon: ListChecks },
  { text: "Shows where each rule came from in your SOP text.", icon: Highlighter },
  { text: "Gives closed files a result: pass, fail, warning, unknown or not applicable.", icon: FolderCheck },
  { text: "Shows the rule, claim data and reasoning behind every finding.", icon: FileSearch },
  { text: "A person on your team confirms each finding.", icon: UserCheck },
  { text: "Fewer hours per file, on the files you provide.", icon: Timer },
];
const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#capabilities", label: "What it does" },
  { href: "#findings", label: "The findings" },
  { href: "#pilot", label: "Design partner pilot" },
];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight) target.classList.add("is-visible");
      else observer.observe(target);
    });
    setReady(true);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="audri-page" data-ready={ready ? "true" : "false"}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#" aria-label="AudRI home"><img className="brand-logo" src="/audri-logo.png" alt="" /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          </nav>
          <div className="header-actions"><a className="button button-small" href={email}>Talk to us <ArrowUpRight size={15} /></a>
            <button className="menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navLinks.map((link) => <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}</nav>}
      </header>
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true"><span className="hero-glow hero-glow-a" /><span className="hero-glow hero-glow-b" /><span className="hero-grain" /></div>
          <div className="hero-copy">
            <h1 id="hero-title">Can your team show why a claim was decided <em>that way?</em></h1>
            <p className="hero-category">AudRI is a Claims Governance system for P&C carriers and MGAs.</p>
            <ul className="pillars">{pillars.map(({ title, text, icon: Icon }) => <li className="pillar" key={title}><span className="pillar-icon"><Icon size={21} strokeWidth={1.6} /></span><p><strong>{title}</strong>{text}</p></li>)}</ul>
            <p className="hero-description">AudRI turns your claims handling guidelines and SOPs into rules your experts approve, then checks your closed claim files against them. Each finding shows the rule, the claim data and the reasoning, and a person on your team confirms it. Same testing scope, fewer hours per file.</p>
            <div className="hero-actions"><a className="button" href={email}>Request a design partner pilot <ArrowUpRight size={17} /></a><a className="text-link" href="#how-it-works">See how it works <ArrowRight size={16} /></a></div>
          </div>
          <HeroSequence />
        </section>
        <section className="container section problem-section" aria-labelledby="problem-title">
          <div data-reveal><p className="eyebrow">THE PROBLEM</p><h2 id="problem-title">Testing takes time.<br />Not all of it is judgment.</h2></div>
          <div className="problem-copy" data-reveal style={delay(120)}>
            <ul className="icon-rows">{problems.map(({ text, icon: Icon }) => <li className="icon-row" key={text}><span className="icon-chip"><Icon size={22} strokeWidth={1.6} /></span>{text}</li>)}</ul>
            <div className="principle"><span className="principle-line" /><p>Your auditors decide the scope. <strong>AudRI never pushes more coverage.</strong></p></div>
          </div>
        </section>
        <section id="how-it-works" className="section how-section" aria-labelledby="how-title">
          <div className="container">
            <div className="product-split how-product">
              <div>
                <div className="section-heading" data-reveal><div><p className="eyebrow">HOW IT WORKS</p><h2 id="how-title">Your standards.<br />A clearer path through testing.</h2></div></div>
                <FlowRail />
              </div>
              <ProductShot {...productShots.ruleset} />
            </div>
            <p className="roadmap-strip" data-reveal><Milestone size={22} strokeWidth={1.6} /><span>AudRI works on closed files after the fact. A person confirms each finding. Checking at decision time is our next build, scoped with design partners.</span></p>
          </div>
        </section>
        <section id="capabilities" className="container section capabilities-section" aria-labelledby="capabilities-title">
          <div className="section-heading" data-reveal><div><p className="eyebrow">WHAT AUDRI DOES</p><h2 id="capabilities-title">Less manual work.<br />More room for your expertise.</h2></div></div>
          <div className="capabilities" data-reveal>{capabilities.map(({ text, icon: Icon }) => <div className="capability" key={text}><span className="icon-chip"><Icon size={22} strokeWidth={1.6} /></span><p>{text}</p></div>)}</div>
          <p className="legend-note" data-reveal><span className="legend-dot unknown" />Unknown means evidence missing, not a fail.</p>
          <p className="not-do" data-reveal><CircleSlash size={22} strokeWidth={1.6} /><span>Works on closed files you provide. Does not replace your auditors, decide claims, or change your claims system.</span></p>
        </section>
        <section id="findings" className="section findings-section" aria-labelledby="finding-title">
          <div className="container">
            <div className="finding-head" data-reveal><p className="eyebrow">WHAT A FINDING LOOKS LIKE</p><h2 id="finding-title">Not just a result.<br />The reasoning behind it.</h2><p>One rule, two closed files, and why each result came out the way it did.</p></div>
            <div className="finding-shot" data-reveal style={delay(120)}>
              <ProductShot {...productShots.validation} />
            </div>
          </div>
        </section>
        <section id="pilot" className="section pilot-section" aria-labelledby="pilot-title"><div className="container product-split pilot-layout"><div className="pilot-inner" data-reveal><p className="eyebrow">BUILD WITH US</p><h2 id="pilot-title">A pilot on your files.<br />A target we set together.</h2><p className="pilot-copy">Design partner pilot: in 60 days on your own closed claims, we show your team auditing more files in fewer hours per file. We set the target together at kickoff, and we work with you until you reach it.</p><a className="button button-light" href={email}>Request a design partner pilot <ArrowUpRight size={17} /></a><p className="pilot-note">Start with a 30-minute conversation. We will tell you plainly whether a pilot makes sense.</p></div><ProductShot {...productShots.pilot} /></div></section>
        <section className="container section founder-section" aria-labelledby="founder-title">
          <div data-reveal><p className="eyebrow">THE FOUNDER</p><h2 id="founder-title">Built by someone who has spent 25 years in enterprise documents.</h2></div>
          <div className="founder-profile" data-reveal style={delay(120)}><div className="initials" aria-hidden="true">KK</div><div><h3>Keshav Koratkar</h3><span className="founder-role">Founder, AudRI</span><p>25 years in enterprise document management: Documentum, DocuSign, Box, Gilead. Author of <em>Products Are Stories.</em></p><p className="founder-ask">We are looking for a small number of US carriers and MGAs to build this with.</p><a className="text-link" href="https://www.linkedin.com/in/keshavkoratkar/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a></div></div>
        </section>
        <section className="contact-section" aria-labelledby="contact-title"><div className="container contact-inner" data-reveal><div><p className="eyebrow">LET’S TALK</p><h2 id="contact-title">Same scope. A better use of your team’s time.</h2></div><a className="contact-link" href={email}>contact@getaudri.com <ArrowUpRight size={23} /></a></div></section>
      </main>
      <footer className="site-footer container"><div className="footer-top"><a className="wordmark" href="#" aria-label="AudRI home">Aud<span>RI</span><span className="wordmark-dot" /></a><p>Built on AWS. Security details are shared under NDA on request.</p><div className="social-links"><a href="https://x.com/getaudri" target="_blank" rel="noopener noreferrer">X (@getaudri) <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/keshavkoratkar/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>© 2026 AudRI</span><a href={email}>contact@getaudri.com</a></div></footer>
    </div>
  );
}
