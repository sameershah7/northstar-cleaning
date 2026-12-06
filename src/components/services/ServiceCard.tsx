interface ServiceCardProps {
    image: string
    service: string
    description: string
}
function ServiceCard({ image, service, description }: ServiceCardProps) {
    return (
        <article className="service-card">
            <img
                className="service-card-image"
                src={image}
                alt={`${service} service`}
                loading="lazy"
                decoding="async"
            />
            <h3 className="service-title">{service}</h3>
            <p className="service-description">{description}</p>
        </article>
    )

}
export default ServiceCard
