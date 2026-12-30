export default function InquiryForm() {
    return (
        <section className="quote section-pad" id="quote">
            <div className="quote__intro">
                <p className="eyebrow"><span /> Let’s talk about your facility</p>
                <h2>Get a commercial cleaning <em>estimate.</em></h2>
                <p>
                    We provide tailored cleaning plans for offices, workplaces, and commercial facilities across Long Island. Online estimate requests are temporarily unavailable.
                </p>
                <div className="quote__note">
                    <span aria-hidden="true">✳</span>
                    Please check back soon to request a quote.
                </div>
            </div>

            <div className="quote__form-wrap">
                <div className="quote-form quote-form--unavailable" role="status">
                    <div className="quote-form__heading">
                        <span>ONLINE ESTIMATE REQUESTS</span>
                        <h3>Our request form is temporarily unavailable.</h3>
                    </div>
                    <p className="quote-form__unavailable-copy">
                        Please check back soon to request a commercial cleaning estimate.
                    </p>
                </div>
            </div>
        </section>
    );
}
