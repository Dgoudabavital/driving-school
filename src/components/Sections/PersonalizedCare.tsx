const checkIcon = "https://lh3.googleusercontent.com/aida-public/AB6AXuBz4giAp0b0hO1aRuIGJ7baqBJxrTQgCJu8CkuvTtDbygJsu9DraiL5Oe5tQEe3IO03eTC7lAlKqLSpHPaIjTWjyjXDKmowJPYGyVvhyRBmadGcbt_Y_uVqmQhelnbfJF4MIgi9AoLkLUbFLQYP4gxx-UyWM4RP1ZbcLjMicXWTW2F6wzJNGUWgdV0E5OAXTFiHvb_wt4p0y1IaodpmJo9q3LjUrnyKCHljktPbwyDx7GSKRfRZBDOs5ZygWBMT6Yqna-Yfd9V6GYw";

const features = [
    {
        title: "Tailored Plans",
        description: "Customized mental health care plans designed around your unique goals and needs."
    },
    {
        title: "Expert Guidance",
        description: "Work with licensed professionals who specialize in evidence-based treatment approaches."
    },
    {
        title: "Flexible Options",
        description: "Choose from in-person, virtual, or hybrid sessions that fit your lifestyle."
    }
];

const PersonalizedCare = () => {
    return (
        <section className="py-16 md:py-24">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                Why Choose Personalized Care?
            </h2>
            <div className="grid md:grid-cols-2 gap-16 items-center">
                {/* Illustration */}
                <div className="relative">
                    <img
                        alt="Therapist talking to a patient"
                        className="w-full max-w-md mx-auto hover:scale-105 transition-transform duration-500"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7ExU8RlMURzuOTHs9TX_oiNTnjulGHlbfDInYyER0XOTQ1dHxUVWC2R6Vw_bNCDWjv3J6qBUHrm7b5F093F4Qs5lbNb5R7wlg0G-6L36oc8rWVBA-eQRaDzIAn6akJJZjW_ndWh5Y4Z7NvjkPPr8sELEN1F9AwbtS2C-4ehNRg5zPccVhqZXiKS07rOZfWBzAlDC2EbkbMTNT-Fp9qb5XgRMfNytxFyuEONQ6HnB4_rjWqN_5g-kCKKuSxVxUQqtAcwdr7xiwGGM"
                    />
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-20 bg-white p-6 rounded-2xl shadow-lg w-64 backdrop-blur-sm animate-slideUp">
                        <h4 className="font-bold mb-2">Holistic Approach:</h4>
                        <p className="text-gray-600 text-sm">We treat the whole person, not just symptoms.</p>
                        <div className="absolute -bottom-3 left-4 w-0 h-0 border-l-[10px] border-l-transparent border-t-[15px] border-t-white border-r-[10px] border-r-transparent"></div>
                    </div>
                </div>

                {/* Features List */}
                <div className="space-y-10">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-start space-x-6 hover:translate-x-2 transition-transform cursor-pointer"
                        >
                            <div className="bg-brand-secondary/50 p-3 rounded-full flex-shrink-0">
                                <img alt={`${feature.title} icon`} className="h-8 w-8" src={checkIcon} />
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PersonalizedCare;
