import config from '../utils/config.js';

const ResultDisplay = ({ result, category, toUnit }) => {
  const unitName = config.categories[category]?.units[toUnit]?.name || 'Unknown Unit';

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold mb-2 text-gray-700">Result</label>
      <div className="w-full p-3 border-2 border-gray-300 rounded-lg bg-gradient-to-r from-accent/10 to-primary/10 shadow-sm">
        <span className="text-lg font-bold text-gray-800">{isNaN(result) ? 'Invalid' : result.toFixed(4)}</span>
        <span className="text-sm text-gray-600 ml-2">{unitName}</span>
      </div>
    </div>
  );
};

export default ResultDisplay;
