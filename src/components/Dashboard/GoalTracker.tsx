import React from 'react';

const GoalTracker: React.FC = () => {
    const goals = [
        { title: "Meditate 3x a week", current: 2, total: 3, percent: "66%" },
        { title: "Journal every morning", current: 5, total: 7, percent: "71%" }
    ];

    return (
        <div className="flex flex-col bg-primary/20 rounded-lg p-5 group transition-transform duration-300 ease-in-out hover:-translate-y-2 justify-between">
            <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">track_changes</span>
                <h3 className="text-white text-lg font-bold">My Well-being Goals</h3>
            </div>
            <div className="space-y-4">
                {goals.map((goal, index) => (
                    <div key={index}>
                        <div className="flex justify-between items-baseline mb-1">
                            <p className="text-white/90 text-sm font-medium">{goal.title}</p>
                            <p className="text-white/60 text-xs">{goal.current} / {goal.total}</p>
                        </div>
                        <div className="w-full bg-black/20 rounded-full h-2">
                            <div
                                className="bg-primary rounded-full h-2"
                                style={{ width: goal.percent }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
            <button className="mt-6 w-full text-center bg-primary/80 hover:bg-primary text-background-dark font-bold py-2 px-4 rounded-full transition-colors text-sm">
                Track Goals
            </button>
        </div>
    );
};

export default GoalTracker;
