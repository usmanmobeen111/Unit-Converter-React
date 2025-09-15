const ConverterInput = ({ value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold mb-2 text-gray-700">Value</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-full p-3 border-2 border-gray-300 rounded-lg bg-white shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 appearance-none"
        placeholder="Enter value"
      />
    </div>
  );
};

export default ConverterInput;
