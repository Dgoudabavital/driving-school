import React from 'react';

interface ResourceCardProps {
    title: string;
    description: string;
    imageUrl: string;
    type: string;
    icon: string;
    tags: string[];
    isSelected?: boolean;
    onClick?: () => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, description, imageUrl, type, icon, tags, isSelected, onClick }) => {
    return (
        <div
            className={`flex flex-col bg-white/5 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 ${isSelected ? 'ring-2 ring-primary scale-[1.02]' : ''
                }`}
            onClick={onClick}
        >
            <div className="relative aspect-video overflow-hidden">
                <div
                    className="absolute inset-0 bg-center bg-cover transition-transform duration-500 hover:scale-110"
                    style={{ backgroundImage: `url('${imageUrl}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-3 right-3 flex items-center gap-2 bg-background-dark/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="material-symbols-outlined text-primary text-base">{icon}</span>
                    <p className="text-white text-xs font-medium">{type}</p>
                </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-white text-lg font-bold mb-2 line-clamp-2">{title}</h3>
                <p className="text-white/60 text-sm mb-4 flex-grow line-clamp-3">{description}</p>
                <div className="flex gap-2 flex-wrap">
                    {tags.map((tag, index) => (
                        <span key={index} className="text-xs text-primary bg-primary/20 px-2 py-1 rounded-full transition-colors hover:bg-primary/30">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResourceCard;
