import config from './config.js';

export function convert(category, fromUnit, toUnit, value) {
  if (!config.categories[category]) {
    return NaN;
  }
  if (!config.categories[category].units[fromUnit] || !config.categories[category].units[toUnit]) {
    return NaN;
  }
  if (category === 'temperature') {
    return convertTemperature(fromUnit, toUnit, value);
  }

  const fromFactor = config.categories[category].units[fromUnit].factor;
  const toFactor = config.categories[category].units[toUnit].factor;
  return value * (fromFactor / toFactor);
}

function convertTemperature(fromUnit, toUnit, value) {
  let celsius;
  // Convert to Celsius first
  if (fromUnit === '°C') {
    celsius = value;
  } else if (fromUnit === '°F') {
    celsius = (value - 32) * 5 / 9;
  } else if (fromUnit === 'K') {
    celsius = value - 273.15;
  } else {
    return NaN;
  }

  // Convert from Celsius to target
  if (toUnit === '°C') {
    return celsius;
  } else if (toUnit === '°F') {
    return (celsius * 9 / 5) + 32;
  } else if (toUnit === 'K') {
    return celsius + 273.15;
  } else {
    return NaN;
  }
}
