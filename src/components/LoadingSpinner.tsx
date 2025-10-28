const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl animate-pulse">🍳</span>
        </div>
      </div>
      <div className="text-center">
        <div className="text-white/90 text-2xl font-bold mb-3">
          AI Chef is cooking up some recipes...
        </div>
        <div className="text-white/70 text-base">
          This may take a few moments
        </div>
      </div>
      <div className="flex space-x-3">
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;