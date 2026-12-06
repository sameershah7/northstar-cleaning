import "./about.css"
import WhyChooseUsCard from "./WhyChooseUsCard";

interface WhyChooseUsFeature {
    title: string;
    description: string;
}

const features: WhyChooseUsFeature[] = [
    {
        title: "Professional Cleaning Approach",
        description:
            "We focus on careful cleaning practices and attention to detail to help maintain fresh and comfortable spaces.",
    },
    {
        title: "Reliable Service",
        description:
            "We value your time and believe in clear communication and dependable service.",
    },
    {
        title: "Attention to Detail",
        description:
            "We believe that the little details make a difference in creating cleaner, more welcoming environments.",
    },
];

function WhyChooseUs() {
    return (
        <section className="why-choose-us-section" id="why-choose-us">
            <div className="container why-choose-us-container">

                <div className="why-choose-us-grid">
                    <div>
                        <span className="why-choose-us-subtitle">WHY CHOOSE US</span>
                        <h2 className="why-choose-us-title">
                            Why Customers Choose Northstar
                        </h2>

                        <p className="why-choose-us-intro">
                            We believe in making every cleaning experience
                            simple, reliable, and focused on quality.
                        </p>
                        {features.map(item =>
                            <WhyChooseUsCard
                                key={item.title}
                                title={item.title}
                                description={item.description}
                            />
                        )}

                    </div>
                    <div className="why-choose-us-image-wrapper">
                        <img
                            src="images/optimized/why-choose-us-cleaning.webp"
                            alt="Professional cleaner preparing a living room"
                            className="why-choose-us-image"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
