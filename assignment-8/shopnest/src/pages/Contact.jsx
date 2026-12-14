import { useState } from "react";

export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <section className="contact">
            <h1>Contact Us</h1>
            {sent ? (
                <p className="message">Thanks for reaching out! We'll get back to you soon.</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <label>
                        Name
                        <input type="text" required />
                    </label>
                    <label>
                        Email
                        <input type="email" required />
                    </label>
                    <label>
                        Message
                        <textarea rows="5" required />
                    </label>
                    <button type="submit" className="btn">Send</button>
                </form>
            )}
        </section>
    );
}