import { useState, useEffect } from 'react';
import { convert } from '../utils/conversions.js';
import config from '../utils/config.js';

export function useConverter() {
  const defaultCategory = 'mass';
  const defaultFrom = 'kg';
  const defaultTo = 'g';

  const [category, setCategory] = useState(defaultCategory);
  const [fromUnit, setFromUnit] = useState(defaultFrom);
  const [toUnit, setToUnit] = useState(defaultTo);
  const [value, setValue] = useState(1);
  const [result, setResult] = useState(0);

  useEffect(() => {
    const res = convert(category, fromUnit, toUnit, value);
    setResult(res);
  }, [category, fromUnit, toUnit, value]);

  useEffect(() => {
    if (!config.categories[category]) {
      // fallback to default category if invalid
      setCategory('mass');
      return;
    }
    const units = Object.keys(config.categories[category].units);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  }, [category]);

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  return {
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
  };
}
