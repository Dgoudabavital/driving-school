const CTASection = () => {
    return (
        <section className="rounded-3xl py-16 px-8 my-24 text-center bg-brand-secondary hover:shadow-xl transition-shadow">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to begin your journey?<br />Take the first step today.
            </h2>
            <a
                className="inline-block mt-8 bg-white text-gray-800 font-semibold px-10 py-4 rounded-full shadow-md hover:bg-gray-100 hover:scale-105 transition-all"
                href="#"
            >
                Schedule a Consultation
            </a>
        </section>
    );
};

export default CTASection;
