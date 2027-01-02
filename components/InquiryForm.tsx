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
                throw new Error("Estimate request failed");
            }

            setFormStatus("success");
            form.reset();
        } catch (error) {
            console.error("Commercial cleaning estimate request error:", error);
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
                    Tell us about your facility and preferred service schedule. We’ll follow up with the details.
                </p>
                <div className="quote__note">
                    <span aria-hidden="true">✳</span>
                    No obligation, just a helpful conversation.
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
                            <label htmlFor="businessName">Business name</label>
                            <input id="businessName" name="businessName" type="text" autoComplete="organization" placeholder="Business or facility name" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="squareFootage">Square footage estimate</label>
                            <input id="squareFootage" name="squareFootage" type="number" inputMode="numeric" min="1" placeholder="e.g. 5,000" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="firstName">First name</label>
                            <input id="firstName" name="firstName" type="text" autoComplete="given-name" placeholder="Jamie" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="lastName">Last name</label>
                            <input id="lastName" name="lastName" type="text" autoComplete="family-name" placeholder="Smith" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="phone">Phone number</label>
                            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field">
                            <label htmlFor="email">Email address</label>
                            <input id="email" name="email" type="email" autoComplete="email" placeholder="jamie@example.com" required disabled={isSubmitting} />
                        </div>
                        <div className="form-field form-field--full">
                            <label htmlFor="frequency">Cleaning frequency</label>
                            <select id="frequency" name="frequency" defaultValue="" required disabled={isSubmitting}>
                                <option value="" disabled>Select a frequency</option>
                                <option>Daily</option>
                                <option>Twice weekly</option>
                                <option>Weekly</option>
                                <option>Every two weeks</option>
                                <option>Monthly</option>
                                <option>One-time cleaning</option>
                                <option>Not sure yet</option>
                            </select>
                        </div>
                        <div className="form-field form-field--full">
                            <label htmlFor="message">Additional details</label>
                            <textarea id="message" name="message" rows={4} placeholder="Tell us about the facility, specific areas, and any special requirements..." disabled={isSubmitting} />
                        </div>
                    </div>

                    <button className="button button--primary quote-form__submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sending your request..." : "Request a commercial estimate"}
                        {!isSubmitting && <span aria-hidden="true">↗</span>}
                    </button>
                    <p className="quote-form__privacy">Your details are used only to follow up about your cleaning request.</p>
                </form>
            </div>
        </section>
    );
}
