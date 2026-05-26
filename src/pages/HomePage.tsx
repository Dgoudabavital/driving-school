import Hero from '../components/Home/Hero';
import UnderstandingNeeds from '../components/Sections/UnderstandingNeeds';
import PersonalizedCare from '../components/Sections/PersonalizedCare';
import Testimonial from '../components/Sections/Testimonial';
import CTASection from '../components/Sections/CTASection';

const HomePage = () => {
    return (
        <>
            <Hero />
            <UnderstandingNeeds />
            <PersonalizedCare />
            <Testimonial />
            <CTASection />
        </>
    );
};

export default HomePage;
