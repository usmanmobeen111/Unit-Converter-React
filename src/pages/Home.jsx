import React from 'react';
import { useConverter } from '../hooks/useConverter.js';
import CategorySelector from '../components/CategorySelector.jsx';
import UnitDropdown from '../components/UnitDropdown.jsx';
import ConverterInput from '../components/ConverterInput.jsx';
import ResultDisplay from '../components/ResultDisplay.jsx';
import SwapButton from '../components/SwapButton.jsx';
import Notification from '../components/Notification.jsx';
import Footer from '../components/Footer.jsx';

const Home = () => {
  const {
    category,
    setCategory,
    fromUnit,
    setFromUnit,
    toUnit,
    setToUnit,
    value,
    setValue,
    result,
    swapUnits,
  } = useConverter();

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-md mx-auto bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-white/20">
        <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Unit Converter</h1>
        <CategorySelector category={category} setCategory={setCategory} />
        <ConverterInput value={value} onChange={setValue} />
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1">
            <UnitDropdown
              label="From"
              value={fromUnit}
              onChange={setFromUnit}
              category={category}
            />
          </div>
          <SwapButton onClick={swapUnits} />
          <div className="flex-1">
            <UnitDropdown
              label="To"
              value={toUnit}
              onChange={setToUnit}
              category={category}
            />
          </div>
        </div>
        <ResultDisplay result={result} category={category} toUnit={toUnit} />
      </div>
    </div>
      <Footer/>
    </>
  );
};

export default Home;
