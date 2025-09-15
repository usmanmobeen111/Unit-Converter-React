const config = {
  categories: {
    mass: {
      name: 'Mass',
      units: {
        kg: { name: 'Kilogram', factor: 1 },
        g: { name: 'Gram', factor: 0.001 },
        lb: { name: 'Pound', factor: 0.453592 },
        oz: { name: 'Ounce', factor: 0.0283495 },
        ton: { name: 'Ton', factor: 1000 },
      },
    },
    length: {
      name: 'Length',
      units: {
        m: { name: 'Meter', factor: 1 },
        km: { name: 'Kilometer', factor: 1000 },
        cm: { name: 'Centimeter', factor: 0.01 },
        mm: { name: 'Millimeter', factor: 0.001 },
        inch: { name: 'Inch', factor: 0.0254 },
        foot: { name: 'Foot', factor: 0.3048 },
        mile: { name: 'Mile', factor: 1609.34 },
      },
    },
    area: {
      name: 'Area',
      units: {
        'm²': { name: 'Square Meter', factor: 1 },
        'km²': { name: 'Square Kilometer', factor: 1000000 },
        'ft²': { name: 'Square Foot', factor: 0.092903 },
        acre: { name: 'Acre', factor: 4046.86 },
        hectare: { name: 'Hectare', factor: 10000 },
      },
    },
    volume: {
      name: 'Volume',
      units: {
        ml: { name: 'Milliliter', factor: 0.001 },
        l: { name: 'Liter', factor: 1 },
        'm³': { name: 'Cubic Meter', factor: 1000 },
        'ft³': { name: 'Cubic Foot', factor: 28.3168 },
        gallon: { name: 'Gallon', factor: 3.78541 },
      },
    },
    speed: {
      name: 'Speed',
      units: {
        'm/s': { name: 'Meter per Second', factor: 1 },
        'km/h': { name: 'Kilometer per Hour', factor: 0.277778 },
        mph: { name: 'Mile per Hour', factor: 0.44704 },
        knot: { name: 'Knot', factor: 0.514444 },
      },
    },
    temperature: {
      name: 'Temperature',
      units: {
        '°C': { name: 'Celsius', factor: 1 },
        '°F': { name: 'Fahrenheit', factor: 1 },
        K: { name: 'Kelvin', factor: 1 },
      },
    },
    time: {
      name: 'Time',
      units: {
        s: { name: 'Second', factor: 1 },
        min: { name: 'Minute', factor: 60 },
        h: { name: 'Hour', factor: 3600 },
        day: { name: 'Day', factor: 86400 },
        week: { name: 'Week', factor: 604800 },
      },
    },
    energy: {
      name: 'Energy',
      units: {
        J: { name: 'Joule', factor: 1 },
        kJ: { name: 'Kilojoule', factor: 1000 },
        cal: { name: 'Calorie', factor: 4.184 },
        kcal: { name: 'Kilocalorie', factor: 4184 },
        'Wh': { name: 'Watt-hour', factor: 3600 },
      },
    },
    pressure: {
      name: 'Pressure',
      units: {
        Pa: { name: 'Pascal', factor: 1 },
        bar: { name: 'Bar', factor: 100000 },
        atm: { name: 'Atmosphere', factor: 101325 },
        psi: { name: 'PSI', factor: 6894.76 },
        torr: { name: 'Torr', factor: 133.322 },
      },
    },
    data: {
      name: 'Data Size',
      units: {
        bit: { name: 'Bit', factor: 1 },
        byte: { name: 'Byte', factor: 8 },
        KB: { name: 'Kilobyte', factor: 8000 },
        MB: { name: 'Megabyte', factor: 8000000 },
        GB: { name: 'Gigabyte', factor: 8000000000 },
      },
    },
  },
};

export default config;
