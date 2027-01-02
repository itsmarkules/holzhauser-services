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

export default function About() {
    return (
        <section className="services section-pad" id="services">
            <div className="section-heading">
                <p className="eyebrow"><span /> Commercial cleaning services</p>
                <h2>Professional care for <em>your workplace.</em></h2>
                <p className="section-heading__text">
                    Recurring office cleaning and facility maintenance, shaped around your business.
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
    );
}
