const STEPS = [
  {
    n: '01',
    title: 'Detailed Case Taking',
    text: 'A dedicated 45–60 minute consultation (in-clinic or video) exploring your physical symptoms, lifestyle, diet, sleep, and emotional stress patterns.',
  },
  {
    n: '02',
    title: 'Constitutional Analysis',
    text: 'Using classical repertorization and miasmatic evaluation, we identify the single constitutional remedy that resonates with your totality of symptoms.',
  },
  {
    n: '03',
    title: 'Personalized Dispensing',
    text: 'Freshly medicated remedies are dispensed at our clinic pharmacy or couriered directly to your doorstep with clear dosage & wellness guidelines.',
  },
  {
    n: '04',
    title: 'Tracked Follow-Ups',
    text: 'Scheduled 3-to-4-week reviews monitor your healing progress, fine-tune potencies, and gently taper off medicines once full recovery is achieved.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--steps">
      <div className="container">
        <div className="section-head section-head--roomy reveal">
          <span className="eyebrow eyebrow--white">Your Healing Roadmap</span>
          <h2 className="section-title">How Classical Homoeopathy Works</h2>
          <p className="section-lead">
            A structured, transparent four-step clinical journey designed to uncover the root cause
            and guide your steady recovery.
          </p>
        </div>

        <div className="steps reveal">
          {STEPS.map((s) => (
            <div key={s.n} className="step">
              <div className="step__num">{s.n}</div>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
