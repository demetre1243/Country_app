const input = document.getElementById("countryInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.onclick = async () => {

    const country = input.value;

    if (country === "") {
        result.innerHTML = "Please enter a country name";
        return;
    }

    result.innerHTML = "Loading...";

    try {

        const response = await fetch(`https://restcountries.com/v3.1/name/${country}`);

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();

        const c = data[0];

        result.innerHTML = `
<h2>${c.name.common}</h2>
<img src="${c.flags.svg}" alt="Flag of ${c.name.common}">
<p><b>Capital:</b> ${c.capital}</p>
<p><b>Population:</b> ${c.population}</p>
`;

    } catch (error) {

        result.innerHTML = "ქვეყანა ვერ მოიძებნა";

    }

}