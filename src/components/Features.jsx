import FeatureCard from "./FeatureCard";

function Features() {
    return (
        <section>
            <FeatureCard
                title="Exquisite Locations"
                description="Only the most inspiring settings."
            />

            <FeatureCard
                title="Productivity Essentials"
                description="WiFi, quiet spaces, and comfortable workstations."
            />

            <FeatureCard
                title="Luxury Accommodations"
                description="From private villas to hidden retreats."
            />

            <FeatureCard
                title="Tailored Activities"
                description="Balancing relaxation, exploration, and productivity."
            />
        </section>
    );
}

export default Features;