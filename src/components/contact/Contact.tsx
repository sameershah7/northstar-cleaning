import "./contact.css"
import React, { useState } from "react"

interface ContactFormData {
    name: string,
    email: string,
    phone: string,
    services: string,
    message: string
}

function Contact() {
    const [formData, setFormData] = useState<ContactFormData>({
        name: "",
        email: "",
        phone: "",
        services: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        setIsSubmitted(false);
    }

    const handleForm = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        setIsSubmitted(true);
        setFormData({
            name: "",
            email: "",
            phone: "",
            services: "",
            message: "",
        })
    };
    return (
        <section className="contact-us-section" id="contact">
            <div className="container contact-us-container">
                <div className="contact-us-heading">
                    <span className="contact-us-subtitle">CONTACT US</span>

                    <h2 className="contact-us-title">
                        Let's Make Your Space Shine
                    </h2>

                    <p className="contact-us-description">
                        Tell us what you need, and we'll help you find the right cleaning service.
                    </p>
                    {isSubmitted && (
                        <p className="contact-success-message" role="status">
                            Thank you! The form is working. This demo does not send messages yet.
                        </p>
                    )}
                </div>

                <form onSubmit={handleForm} className="contact-us-form">

                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        placeholder="Enter Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Enter Your Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="phone">Phone:</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter You Contact Number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                    />

                    <label htmlFor="services">Select service</label>
                    <select
                        id="services"
                        name="services"
                        value={formData.services}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>-- Choose a service --</option>
                        <option value="residential-cleaning">Residential Cleaning</option>
                        <option value="commercial-cleaning">Commercial Cleaning</option>
                        <option value="deep-cleaning">Deep Cleaning</option>
                    </select>

                    <label htmlFor="message">Message:</label>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="Leave Us A Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="contact-us-action-btn">
                        Send Message
                    </button>
                </form>

            </div>
        </section>
    )
}

export default Contact
