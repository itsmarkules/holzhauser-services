const services = [
    {
        number: "01",
        name: "Office & workplace cleaning",
        description: "Keep offices and workspaces clean, welcoming, and ready for the people who use them every day.",
        detail: "Recurring · Schedule to fit",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "A clean, modern office workspace",
    },
    {
        number: "02",
        name: "Commercial janitorial",
        description: "Routine attention for shared spaces, restrooms, and high-traffic areas throughout your facility.",
        detail: "Daily · Weekly · Custom plans",
        image: "https://images.unsplash.com/photo-1497366813907-6e9a9a3c8b28?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "A professional shared office area",
    },
    {
        number: "03",
        name: "Facility deep cleaning",
        description: "A thorough, one-time refresh for offices and commercial spaces that need extra attention.",
        detail: "One-time · Seasonal · As needed",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "A bright, freshly maintained commercial office",
    },
];

const steps = [
    {
        number: "01",
        title: "Tell us about your facility",
        description: "Share your space, cleaning needs, and schedule. We’ll follow up to discuss a tailored estimate.",
    },
    {
        number: "02",
        title: "Get a tailored cleaning plan",
        description: "We’ll work with you to define the right service and schedule for your business.",
    },
    {
        number: "03",
        title: "Focus on your business",
        description: "Leave the cleaning to our team and keep your workplace ready for staff and visitors.",
    },
];

export default function About() {
    return (
        <>
            <section className="services section-pad" id="services">
                <div className="section-heading">
                    <p className="eyebrow"><span /> Commercial cleaning services</p>
                    <h2>Professional care for <em>your workplace.</em></h2>
                    <p className="section-heading__text">
                        From recurring office cleaning to one-time facility deep cleans, get dependable service shaped around your business.
                    </p>
                </div>

                <div className="service-grid">
                    {services.map((service) => (
                        <article className="service-card" key={service.number}>
                            <div
                                className="service-card__image"
                                role="img"
                                aria-label={service.imageAlt}
                                style={{ backgroundImage: `url("${service.image}")` }}
                            >
                                <span className="service-card__number">{service.number}</span>
                            </div>
                            <div className="service-card__content">
                                <h3>{service.name}</h3>
                                <p>{service.description}</p>
                                <span className="service-card__detail">{service.detail}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="promise section-pad" id="about">
                <div className="promise__decoration" aria-hidden="true">✳</div>
                <div className="promise__intro">
                    <p className="eyebrow eyebrow--light"><span /> The Holzhauser difference</p>
                    <h2>A cleaner facility. <em>A smoother workday.</em></h2>
                    <p>
                        A clean workplace supports the people and work inside it. We make commercial cleaning straightforward with clear communication, flexible scheduling, and attention to the spaces your business depends on.
                    </p>
                    <a className="text-link text-link--light" href="#quote">
                        Request a facility estimate <span aria-hidden="true">↗</span>
                    </a>
                </div>
                <div className="promise__points">
                    <article>
                        <span className="promise__icon" aria-hidden="true">01</span>
                        <div>
                            <h3>Built around your facility</h3>
                            <p>Every workplace has different needs. We’ll listen to your priorities and build a plan around your space.</p>
                        </div>
                    </article>
                    <article>
                        <span className="promise__icon" aria-hidden="true">02</span>
                        <div>
                            <h3>Consistent standards</h3>
                            <p>A clear scope and thoughtful approach help keep your work areas and shared spaces looking their best.</p>
                        </div>
                    </article>
                    <article>
                        <span className="promise__icon" aria-hidden="true">03</span>
                        <div>
                            <h3>Dependable communication</h3>
                            <p>Stay informed with straightforward communication and scheduling that works for your business.</p>
                        </div>
                    </article>
                </div>
            </section>

            <section className="process section-pad" id="process">
                <div className="section-heading">
                    <p className="eyebrow"><span /> Simple from the start</p>
                    <h2>Three steps to a <em>cleaner workplace.</em></h2>
                </div>
                <div className="process-grid">
                    {steps.map((step) => (
                        <article className="process-step" key={step.number}>
                            <span className="process-step__number">{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>
            </section>

        </>
    );
}
