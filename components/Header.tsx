const heroImage =
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85";

export default function Header() {
    return (
        <header className="site-header">
            <div className="announcement">
                <span className="announcement__sparkle" aria-hidden="true">✳</span>
                Professional commercial cleaning across Long Island
                <a href="#quote">Get a free estimate <span aria-hidden="true">→</span></a>
            </div>

            <nav className="navigation" aria-label="Main navigation">
                <a className="brand" href="#top" aria-label="Holzhauser Facility Services home">
                    <span className="brand__mark" aria-hidden="true" />
                    <span className="brand__wordmark" aria-hidden="true" />
                </a>

                <div className="navigation__links">
                    <a href="#services">Our services</a>
                    <a href="#about">Why Holzhauser</a>
                    <a href="#process">How it works</a>
                </div>

                <a className="button button--nav" href="#quote">
                    Get a free quote <span aria-hidden="true">↗</span>
                </a>
            </nav>

            <section className="hero" id="top">
                <div className="hero__copy">
                    <p className="eyebrow"><span /> Professional commercial cleaning</p>
                    <h1>A cleaner workplace.<br /><em>A better workday.</em></h1>
                    <p className="hero__description">
                        Reliable, detail-focused cleaning for offices, workplaces, and commercial facilities across Long Island.
                        Get a service plan built around your space and schedule.
                    </p>
                    <div className="hero__actions">
                        <a className="button button--primary" href="#quote">
                            Request a facility quote <span aria-hidden="true">↗</span>
                        </a>
                        <a className="text-link" href="#services">
                            Explore commercial services <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                    <div className="hero__notes">
                        <span><b aria-hidden="true">✓</b> Plans tailored to your facility</span>
                        <span><b aria-hidden="true">✓</b> Scheduling built around your business</span>
                    </div>
                </div>

                <div className="hero__visual">
                    <div
                        className="hero__photo"
                        role="img"
                        aria-label="A bright, modern commercial office"
                        style={{ backgroundImage: `url("${heroImage}")` }}
                    />
                    <div className="hero__photo-wash" aria-hidden="true" />
                    <div className="hero__stamp">
                        <span className="hero__stamp-icon" aria-hidden="true">✳</span>
                        <span>A better workday<br />starts here</span>
                    </div>
                    <div className="hero__caption">
                        <span className="hero__caption-dot" />
                        Professional care for your workplace
                    </div>
                </div>
            </section>

            <div className="trust-strip" aria-label="Our service commitments">
                <span>Commercial cleaning plans tailored to you</span>
                <i aria-hidden="true" />
                <span>Reliable, consistent service</span>
                <i aria-hidden="true" />
                <span>Serving Nassau &amp; Suffolk</span>
            </div>
        </header>
    );
}
