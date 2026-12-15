import { FileSearch, FileText, FolderCheck, ListChecks, Pause, Play, ShieldCheck, UserCheck } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const sopExcerpt = "“Make initial contact with the claimant by the end of the business day following receipt of the first notice of loss.”";
const ruleText = "Initial claimant contact by the end of the next business day.";
const reviewerLine = "Reviewer: confirmed by a person on your team";

const findings = [
  {
    key: "pass",
    badge: "Pass",
    facts: [["Notice received", "Monday, 9:10 AM"], ["Initial contact recorded", "Tuesday, 11:40 AM"]],
    reasoning: "First contact was recorded on the next business day, so the rule is met.",
  },
  {
    key: "fail",
    badge: "Fail",
    facts: [["Notice received", "Monday, 9:10 AM"], ["Initial contact recorded", "Wednesday, 2:30 PM"]],
    reasoning: "The SOP requires contact by the end of the next business day. The file records first contact on the second business day, so the rule is not met.",
  },
] as const;

/* Loop timing in milliseconds: highlight, two facts, reasoning, badge, reviewer, then hold and crossfade. */
const stepTimes = [500, 1500, 2100, 2900, 4100, 4900] as const;
const lastStep = stepTimes.length;
const holdFrom = 4900;
const fadeAt = 7400;
const cycle = 7900;
const tick = 100;

type LoopState = { index: number; step: number; fading: boolean };
/* The fail example fully shown: the server render and the reduced motion state. */
const staticState: LoopState = { index: 1, step: lastStep, fading: false };

export function HeroSequence() {
  const ref = useRef<HTMLDivElement>(null);
  const elapsed = useRef(holdFrom);
  const [state, setState] = useState<LoopState>(staticState);
  const [motionOk, setMotionOk] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    const el = ref.current;
    let observer: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => setInView(entry.isIntersecting)), { threshold: 0.2 });
      observer.observe(el);
    } else {
      setInView(true);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  const running = motionOk && playing && inView && tabVisible;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      elapsed.current += tick;
      const now = elapsed.current;
      if (now >= cycle) {
        elapsed.current = 0;
        setState((prev) => ({ index: (prev.index + 1) % findings.length, step: 0, fading: false }));
        return;
      }
      const step = stepTimes.filter((time) => now >= time).length;
      const fading = now >= fadeAt;
      setState((prev) => (prev.step === step && prev.fading === fading ? prev : { ...prev, step, fading }));
    }, tick);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="process-preview" ref={ref} role="group" aria-label="Illustrative example: a closed claim file checked against a rule from your SOP" data-finding={findings[state.index]?.key} data-step={state.step}>
      <div className="preview-topline"><span>FROM SOP TO FINDING</span><span className="illus-tag">Illustrative example</span></div>
      <div className="loop-stage">
        {findings.map((finding, index) => {
          const active = index === state.index;
          const step = active ? state.step : 0;
          const on = (base: string, at: number) => (step >= at ? `${base} is-on` : base);
          return (
            <div className={active && !state.fading ? "loop-finding is-active" : "loop-finding"} aria-hidden={!active} key={finding.key}>
              <div className="preview-block">
                <span className="mini-label">RULE FROM YOUR SOP</span>
                <p className="preview-quote"><mark className={on("seq-mark", 1)}>{ruleText}</mark></p>
              </div>
              <div className="preview-finding">
                <div className="finding-top"><span className="mini-label">PERSONAL AUTO CLAIM</span><span className={on(`result result-${finding.key} seq-stamp`, 5)}>{finding.badge}</span></div>
                <dl className="preview-facts">
                  {finding.facts.map(([label, value], factIndex) => (
                    <div className={on("seq-item", factIndex + 2)} key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <p className={on("preview-reasoning seq-item", 4)}>{finding.reasoning}</p>
                <div className={on("preview-reviewer seq-item", 6)}><ShieldCheck size={17} /><span>{reviewerLine}</span></div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="preview-footer">
        <span className="loop-dots" aria-hidden="true">{findings.map((finding, index) => <span className={index === state.index ? `loop-dot ${finding.key} is-current` : "loop-dot"} key={finding.key} />)}</span>
        <button type="button" className="replay-button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause the example" : "Play the example"}>
          {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

export function FindingBoard() {
  return (
    <article className="finding-card finding-board" aria-label="Illustrative example: one rule, a pass finding and a fail finding">
      <div className="board-rule">
        <div className="board-rule-top"><span className="mini-label">RULE</span><span className="illus-tag">Illustrative example</span></div>
        <p className="board-rule-text">{ruleText}</p>
        <span className="source-label">HIGHLIGHTED SOP EXCERPT</span>
        <blockquote><mark>{sopExcerpt}</mark></blockquote>
      </div>
      <div className="board-cases">
        {findings.map((finding) => (
          <section className="board-case" data-result={finding.key} key={finding.key} aria-label={`${finding.badge} finding`}>
            <div className="finding-top"><span className="mini-label">CLAIM DATA</span><span className={`result result-${finding.key}`}>{finding.badge}</span></div>
            <dl>
              {finding.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <span className="mini-label board-label">REASONING</span>
            <p className="board-reasoning">{finding.reasoning}</p>
            <p className="board-reviewer"><ShieldCheck size={17} /><span>{reviewerLine}</span></p>
          </section>
        ))}
      </div>
      <div className="result-legend">
        <span className="mini-label">RESULT LEGEND</span>
        <p><span className="legend-dot pass" /><strong>Pass:</strong> requirement met</p>
        <p><span className="legend-dot fail" /><strong>Fail:</strong> requirement not met</p>
        <p><span className="legend-dot warning" /><strong>Warning:</strong> needs closer review</p>
        <p><span className="legend-dot unknown" /><strong>Unknown:</strong> evidence missing, not a fail</p>
        <p><span className="legend-dot neutral" /><strong>Not applicable:</strong> rule does not apply</p>
      </div>
    </article>
  );
}

const flow = [
  { label: "Your SOP", text: "Your auditors set the scope.", icon: FileText },
  { label: "Rules your experts approve", text: "Each rule shows its SOP source.", icon: ListChecks },
  { label: "Closed files checked", text: "Against the rules you approved.", icon: FolderCheck },
  { label: "Findings", text: "Rule, claim data and reasoning.", icon: FileSearch },
  { label: "A person confirms", text: "The judgment stays with your team.", icon: UserCheck },
];

export function FlowRail() {
  return (
    <div className="flow" data-reveal>
      <span className="flow-line" aria-hidden="true" />
      <ol aria-label="From your SOP to a confirmed finding">
        {flow.map(({ label, text, icon: Icon }, index) => (
          <li key={label} style={{ "--i": index } as CSSProperties}>
            <span className="flow-dot"><Icon size={22} strokeWidth={1.6} /></span>
            <span className="flow-copy"><span className="flow-label">{label}</span><span className="flow-text">{text}</span></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
