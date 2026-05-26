const Hero = () => {
    // #region agent log
    const sendLog = (payload: Record<string, unknown>) => {
        const body = JSON.stringify(payload);
        navigator.sendBeacon?.(
            'http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9',
            new Blob([body], { type: 'application/json' }),
        );

        fetch('http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9', {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body,
        }).catch(() => { });

        // Fallback GET beacon.
        try {
            const img = new Image();
            img.src = `http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9?payload=${encodeURIComponent(body)}&ts=${Date.now()}`;
        } catch {
            // ignore
        }
    };

    const debugLog = (message: string, data: Record<string, unknown>, hypothesisId: string) =>
        sendLog({
            sessionId: 'debug-session',
            runId: 'run2',
            hypothesisId,
            location: 'src/components/Home/Hero.tsx',
            message,
            data,
            timestamp: Date.now(),
        });

    const handleGetStartedClick = () => {
        debugLog('cta_click', { target: 'Get Started Today' }, 'H3');
    };
    // #endregion

    return (
        <section className="py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Text content */}
                <div className="animate-slideUp">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Finding Your Path to Inner Peace & Wellness
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Personalized, compassionate mental health support to help you thrive.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 mb-6">
                        <a
                            className="text-gray-800 font-semibold px-8 py-4 rounded-full hover:bg-opacity-90 transition-all hover:scale-105 bg-brand-primary shadow-lg"
                            href="#"
                            onClick={handleGetStartedClick}
                        >
                            Get Started Today
                        </a>
                        <a className="flex items-center space-x-3 font-semibold text-gray-700 hover:text-gray-900 transition-colors" href="#">
                            <img
                                alt="Play icon"
                                className="h-6 w-6"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-oOnNXcu15DRXWX6MafRdn1jvZpjjpVArH7delX2_RiGOkJh9o9gNAx2426SZ9AP4Ikl_fC0mil-LcqzvRcoE-Q5QY5kP5JVYh9o0Qw6pevnNsLZ1VhR9So8yqeGZ20crTAO5SbY9-27bZeI2pakXeDWSYufg65yJ0YFOJ0lWwCqGbu8AB29okz_AVklAtOslhTcg1B7aWWecOGsLJ4C-IUa0DQH9WrDxXw933LnH2VCLDN1nvDbgGBCbHQZMZ1LHRgPU1W9H3Vw"
                            />
                            <span>Watch Our Story</span>
                        </a>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <img
                            alt="Checkmark"
                            className="h-4 w-4"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz4giAp0b0hO1aRuIGJ7baqBJxrTQgCJu8CkuvTtDbygJsu9DraiL5Oe5tQEe3IO03eTC7lAlKqLSpHPaIjTWjyjXDKmowJPYGyVvhyRBmadGcbt_Y_uVqmQhelnbfJF4MIgi9AoLkLUbFLQYP4gxx-UyWM4RP1ZbcLjMicXWTW2F6wzJNGUWgdV0E5OAXTFiHvb_wt4p0y1IaodpmJo9q3LjUrnyKCHljktPbwyDx7GSKRfRZBDOs5ZygWBMT6Yqna-Yfd9V6GYw"
                        />
                        <span>Confidential & Accessible</span>
                    </div>
                </div>

                {/* Image content */}
                <div className="relative">
                    <div
                        className="hero-bg-shape"
                        style={{ top: '-40px', right: '-40px', width: '85%', height: '110%' }}
                    ></div>
                    <img
                        alt="Group of diverse people walking on a sunny path in the woods"
                        className="relative rounded-[40px] shadow-lg w-full hover:scale-[1.02] transition-transform duration-500"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsAHQFrzekFYoPpU7-TKpvOqLt9f_pPIe0sMXcUB1_K4O0VhSaC7laWq6jHn82IZOK6Ndy8g9J-esiy1m7zh_odrOvpYQ6qkRIDmSf-mevXIELZDa51s6XHiKD_BnPezqtz-QDS73tRvCx4HoYkR842Jeh_oUvlD6mRjntIxQi_nBIlvI05_CTVaawNhh5EWX-qXAJovo2nuEFG0MHSNsBK7pGMUVSWzRMM7hKMcfmJRbx3XoqtYI8eHsmxGVwSMrV6xX8dl6Y6dY"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
