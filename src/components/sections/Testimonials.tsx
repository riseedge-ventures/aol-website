import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/content/reviews";
import { Reveal } from "../interactive/Reveal";
import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";

const STAR_PATH = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="review__stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          width="18"
          height="18"
          aria-hidden="true"
          className={i < rating ? "review__star review__star--on" : "review__star"}
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
}

/**
 * Client reviews copied from AOL's public Google Business Profile.
 * The reviews themselves live in src/content/reviews.ts.
 */
export function Testimonials() {
  if (REVIEWS.length === 0) return null;
  return (
    <section id="testimonials" className="section section--navy" aria-labelledby="reviews-heading">
      <div className="container">
        <Reveal className="section__head section__head--center">
          <SectionHeading
            id="reviews-heading"
            align="center"
            tone="onDark"
            eyebrow="Client reviews"
            title="What our clients say <em>on Google</em>"
          />
        </Reveal>
        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={String(i + 1)} className="review">
              <figure className="review__fig">
                <Stars rating={r.rating} />
                {r.title && <p className="review__title">{r.title}</p>}
                <blockquote className="review__quote">
                  <p>&ldquo;{r.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="review__by">
                  <b>{r.name}</b>
                  <span>Google review · {r.when}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="reviews-more">
          <Button
            href={GOOGLE_REVIEWS_URL}
            variant="outline"
            onDark
            iconRight="arrow-right"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read all our reviews on Google
          </Button>
        </div>
      </div>
    </section>
  );
}
