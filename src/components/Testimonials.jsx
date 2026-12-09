import { TESTIMONIALS } from "../data/content.js";

function Stars() {
  return (
    <div className="stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="stories"
      className="section section--alabaster"
      style={{ borderTop: "1px solid var(--sand)" }}
    >
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow eyebrow--outline">Patient Stories</span>
          <h2 className="section-title">Real Journeys of Gentle Recovery</h2>
          <p className="section-lead">
            Discover how individualized constitutional homoeopathy helped our
            patients reclaim lasting wellness without harsh side effects.
          </p>
        </div>

        <div className="grid-3 grid-3--tight reveal">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="review">
              <div>
                <div className="review__head">
                  <span className="review__tag">{t.tag}</span>
                  <Stars />
                </div>
                <p className="review__quote">{t.quote}</p>
              </div>
              <div className="review__foot">
                <div>
                  <p className="review__name">{t.name}</p>
                  <p className="review__meta">{t.meta}</p>
                </div>
                <span className="review__badge">{t.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
