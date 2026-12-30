export default function Footer() {
    return (
        <footer className="site-footer">
            <a className="brand brand--footer" href="#top" aria-label="Holzhauser Facility Services home">
                <span className="brand__mark" aria-hidden="true" />
                <span className="brand__wordmark" aria-hidden="true" />
            </a>
            <p>Professional commercial cleaning across Long Island.</p>
            <a className="site-footer__top" href="#top">Back to top ↑</a>
            <small>© {new Date().getFullYear()} Holzhauser Facility Services.</small>
        </footer>
    );
}
