interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
    return (
        <div className="max-w-2xl mx-auto py-3 mb-8">
            <label className="flex flex-col min-w-40 h-14 w-full">
                <div className="flex w-full flex-1 items-stretch rounded-full h-full">
                    <div className="text-primary flex border-none bg-white/5 items-center justify-center pl-5 rounded-l-full border-r-0">
                        <span className="material-symbols-outlined text-2xl">search</span>
                    </div>
                    <input
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-full text-white focus:outline-0 focus:ring-0 border-none bg-white/5 h-full placeholder:text-white/40 px-4 text-base font-normal leading-normal transition-all focus:bg-white/10"
                        placeholder="Search articles, videos, and more..."
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                    />
                    {value && (
                        <button
                            onClick={() => onChange("")}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">close</span>
                        </button>
                    )}
                </div>
            </label>
        </div>
    );
};

export default SearchBar;
