import config from '../utils/config.js';

const CategorySelector = ({ category, setCategory }) => {
  const categories = Object.keys(config.categories);

  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-3 text-gray-700">Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full p-3 border-2 border-gray-300 rounded-lg bg-white shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {config.categories[cat].name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelector;
