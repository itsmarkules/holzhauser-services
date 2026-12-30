"use client";

import { useState } from "react";

export default function InquiryForm() {
    const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        setFormStatus("idle");

        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/mvgrkbdw", {
                method: "POST",
                headers: { Accept: "application/json" },
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            setFormStatus("success");
            form.reset();
        } catch (error) {
            console.error("Cleaning estimate request error:", error);
            setFormStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="quote section-pad" id="quote">
            <div className="quote__intro">
                <p className="eyebrow"><span /> Let’s talk about your facility</p>
                <h2>Get a commercial cleaning <em>estimate.</em></h2>
                <p>
                    Tell us about your workplace and the cleaning support you need. We’ll be in touch to discuss a service plan and estimate.
                </p>
                <div className="quote__note">
                    <span aria-hidden="true">✳</span>
                    A straightforward conversation about your needs.
                </div>
            </div>

            <div className="quote__form-wrap">
                <div
                    aria-live="polite"
                    className={`form-message ${formStatus !== "idle" ? `form-message--${formStatus}` : ""}`}
                >
                    {formStatus === "success" && "Thanks for reaching out! We’ll be in touch soon."}
                    {formStatus === "error" && "We couldn’t send your request. Please try again in a moment."}
                </div>

                <form onSubmit={handleSubmit} className="quote-form">
                    <div className="quote-form__heading">
                        <span>GET STARTED</span>
                        <h3>Request a free estimate</h3>
                    </div>

                    <div className="form-grid">
                        <div className="form-field">
                            <label htmlFor="businessName">Business or facility name</label>
                            <input id="businessName" name="businessName" type="text" autoComplete="organization" placeholder="Your business" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="name">Contact name</label>
                            <input id="name" name="name" type="text" autoComplete="name" placeholder="Jamie Smith" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="email">Email address</label>
                            <input id="email" name="email" type="email" autoComplete="email" placeholder="jamie@example.com" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="phone">Phone number</label>
                            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="zipCode">Facility ZIP code</label>
                            <input id="zipCode" name="zipCode" inputMode="numeric" autoComplete="postal-code" placeholder="11701" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="serviceType">What kind of facility?</label>
                            <select id="serviceType" name="serviceType" defaultValue="" required disabled={isSubmitting}>
                                <option value="" disabled>Select a facility type</option>
                                <option>Office or workplace</option>
                                <option>Retail or customer-facing space</option>
                                <option>Multi-tenant or shared facility</option>
                                <option>Other commercial facility</option>
                            </select>
                        </div>
                        <div className="form-field">
                            <label htmlFor="frequency">How often do you need service?</label>
                            <select id="frequency" name="frequency" defaultValue="" disabled={isSubmitting}>
                                <option value="">Help me decide</option>
                                <option>Daily</option>
                                <option>Several times per week</option>
                                <option>Weekly</option>
                                <option>One-time cleaning</option>
                            </select>
                        </div>
                        <div className="form-field form-field--full">
                            <label htmlFor="message">Anything else we should know?</label>
                            <textarea id="message" name="message" rows={4} placeholder="Tell us about your facility, priorities, and preferred schedule..." disabled={isSubmitting} />
                        </div>
                    </div>

                    <button className="button button--primary quote-form__submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sending your request..." : "Request a commercial estimate"}
                        {!isSubmitting && <span aria-hidden="true">↗</span>}
                    </button>
                    <p className="quote-form__privacy">Your details are only used to follow up about your cleaning request.</p>
                </form>
            </div>
        </section>
    );
}
