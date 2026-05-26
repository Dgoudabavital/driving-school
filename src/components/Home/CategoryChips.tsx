import React from 'react';

const categories = ["All", "Articles", "Videos", "Podcasts", "Community", "Guided Exercises"];

interface CategoryChipsProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
}

const CategoryChips: React.FC<CategoryChipsProps> = ({ activeCategory, onCategoryChange }) => {
    return (
        <div className="flex justify-center gap-2 sm:gap-3 p-3 flex-wrap mb-10">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onCategoryChange(category)}
                    className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full pl-5 pr-5 transition-all duration-300 ease-out transform ${activeCategory === category
                            ? "bg-primary text-background-dark font-bold scale-105 shadow-lg shadow-primary/30"
                            : "bg-white/5 hover:bg-white/10 text-white/80 font-medium hover:scale-105"
                        }`}
                >
                    <p className="text-sm leading-normal">{category}</p>
                </button>
            ))}
        </div>
    );
};

export default CategoryChips;
