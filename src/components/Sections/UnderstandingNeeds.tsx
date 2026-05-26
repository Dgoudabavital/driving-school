const checkIcon = "https://lh3.googleusercontent.com/aida-public/AB6AXuBz4giAp0b0hO1aRuIGJ7baqBJxrTQgCJu8CkuvTtDbygJsu9DraiL5Oe5tQEe3IO03eTC7lAlKqLSpHPaIjTWjyjXDKmowJPYGyVvhyRBmadGcbt_Y_uVqmQhelnbfJF4MIgi9AoLkLUbFLQYP4gxx-UyWM4RP1ZbcLjMicXWTW2F6wzJNGUWgdV0E5OAXTFiHvb_wt4p0y1IaodpmJo9q3LjUrnyKCHljktPbwyDx7GSKRfRZBDOs5ZygWBMT6Yqna-Yfd9V6GYw";

const needs = [
    ["Anxiety & Stress", "Depression", "Relationship Challenges"],
    ["Trauma & Healing", "Self-Esteem", "Life Transitions"]
];

const UnderstandingNeeds = () => {
    return (
        <section className="rounded-3xl py-16 px-8 md:px-16 my-24 bg-brand-primary">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Understanding Your Needs
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 w-full lg:col-span-2">
                    {needs.map((column, colIndex) => (
                        <ul key={colIndex} className="space-y-4 text-lg">
                            {column.map((need, index) => (
                                <li key={index} className="flex items-center hover:translate-x-2 transition-transform cursor-pointer">
                                    <img alt="Checkmark icon" className="h-6 w-6 mr-3" src={checkIcon} />
                                    {need}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
                <div className="flex flex-col items-center justify-center lg:col-span-1 mt-8 lg:mt-0">
                    <div className="progress-bar-container relative">
                        <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                        <div className="progress-bar-thumb" style={{ left: '75%' }}>
                            <svg className="text-white" fill="currentColor" height="16" viewBox="0 0 16 16" width="16">
                                <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"></path>
                            </svg>
                        </div>
                    </div>
                    <p className="mt-4 text-gray-700">Steps towards healing</p>
                </div>
            </div>
        </section>
    );
};

export default UnderstandingNeeds;
