import config from '../utils/config.js';

const UnitDropdown = ({ label, value, onChange, category, disabled }) => {
  const units = config.categories[category]?.units ? Object.keys(config.categories[category].units) : [];

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold mb-2 text-gray-700">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full p-3 border-2 border-gray-300 rounded-lg bg-white shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
      >
        {units.map((unit) => (
          <option key={unit} value={unit}>
            {config.categories[category]?.units[unit]?.name || 'Unknown'}
          </option>
        ))}
      </select>
    </div>
  );
};

export default UnitDropdown;
