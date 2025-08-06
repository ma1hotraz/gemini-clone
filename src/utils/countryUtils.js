export const fetchCountriesWithDialCodes = async () => {
  try {
    const response = await fetch('https://restcountries.com/v3.1/independent?status=true');
    const data = await response.json();

    const countries = data
      .map((country) => {
        return {
          name: country.name.common,
          code: country.cca2,
          dialCode: country.idd?.root
            ? country.idd.root + (country.idd.suffixes?.[0] || '')
            : null,
        };
      })
      .filter((country) => country.dialCode);

    return countries.sort((a, b) => a.name.localeCompare(b.name));
  } catch (err) {
    console.error('Error fetching country data:', err);
    return [];
  }
};
