interface WhyChooseUsCardProps {
    title: string,
    description: string,
}
function WhyChooseUsCard({ title, description }: WhyChooseUsCardProps) {
    return (
        <article className="why-choose-us-card">
            <h3 className="why-choose-us-card-title">{title}</h3>
            <p className="why-choose-us-card-description">{description}</p>
        </article>
    )
}
export default WhyChooseUsCard
