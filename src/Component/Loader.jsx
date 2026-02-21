import React from 'react';

const Loader = () => {
    return (
        <div className="col-span-full flex flex-col items-center justify-center py-20">
            <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-rose-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-rose-500 rounded-full animate-spin"></div>
            </div>
            <p className="mt-4 text-gray-600 font-semibold animate-pulse">Loading Products...</p>
        </div>
    );
};

export default Loader;
