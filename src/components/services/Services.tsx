import ServiceCard from "./ServiceCard"
import "./services.css"

const servicesData = [
    {
        image: "/images/residential-cleaning.jpg",
        service: "Residential Cleaning",
        description: "Homes, apartments and living spaces"
    },
    {
        image: "/images/commercial-cleaning.jpg",
        service: "Commercial Cleaning",
        description: "Offices and business spaces",
    },
    {
        image: "/images/deep-cleaning.jpg",
        service: "Deep Cleaning",
        description: "Detailed cleaning for difficult areas",
    }
]
function Service() {
    return (
        <section className="container services-section" id="services">
            <div className="services-header">

                <span className="services-subtitle">
                    OUR SERVICES
                </span>
                <h2 className="services-title">
                    Cleaning Solutions for Every Space
                </h2>
                <p className="services-description">
                    From everyday home cleaning to detailed deep cleaning,
                    we help keep your spaces fresh and comfortable.
                </p>

            </div>
            <div className="services-grid">

                {servicesData.map((item) => (
                    <ServiceCard
                        key={item.service}
                        image={item.image}
                        service={item.service}
                        description={item.description}
                    />
                ))}
            </div>
        </section>
    )
}

export default Service
