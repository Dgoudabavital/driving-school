const Testimonial = () => {
    return (
        <section className="py-16 md:py-24 text-center max-w-3xl mx-auto">
            <span className="text-8xl font-serif text-gray-200">"</span>
            <blockquote className="text-2xl md:text-3xl italic font-medium my-4 text-gray-700">
                "Serenity Path changed my life. I finally feel heard and supported on my journey."
            </blockquote>
            <cite className="not-italic text-gray-500">- Sarah K., Wellness Advocate</cite>
            <div className="mt-8 flex justify-center items-center space-x-4">
                <img
                    alt="Avatar of Sarah K"
                    className="h-16 w-16 rounded-full object-cover ring-4 ring-brand-secondary/30 hover:ring-brand-secondary transition-all"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_zlKr9h2gr5sFZxYM3BJdr40rdTQweo8s98hiwaM5OYuDQsqryK7ATnI431Riey-UEksE98s7SAYpnmyLKynzJooTteylfVpO2FSW21zSGQgtvjrTEQz62K9p8-KUxQ30mHK5WUYQv5uOA1qB9zUzHxCnHBK6f54MLLbs_9t2qrAFdwnQPvPHwv_PMZ2OfxAKRimOOoBZxQiPNhsfxLZB3USl5p93GkOF1ks0St2Uf-uxliJagpbtO_wX-LibrXW_krE5bMf5XA4"
                />
                <p className="font-semibold text-lg">Sarah K</p>
            </div>
        </section>
    );
};

export default Testimonial;
