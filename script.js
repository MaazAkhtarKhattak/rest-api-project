const countriesContainer = document.querySelector(".countries-api-container");
const modeIcon = document.querySelector("#icon");
const modeType = document.querySelector(".mode-type");
const filterByRegion = document.querySelector(".filter-by-region");
const inputField = document.querySelector("#search-item");
const modeContainer = document.querySelector(".mode-container")

let allCountriesData;

fetch("https://restcountries.com/v3.1/all")
  .then((response) => response.json())
  .then((data) => {
    renderCountries(data);
    allCountriesData = data;
  });

filterByRegion.addEventListener("change", (e) => {
  fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
    .then((response) => response.json())
    .then(renderCountries);
});

function enableDarkMode() {
  modeIcon.classList.remove('fa-regular', 'fa-moon')
  modeIcon.classList.add('fa-solid', 'fa-sun')
  modeType.innerText = "Light Mode"
  console.log(modeIcon);
  document.body.classList.add('dark-mode')
  localStorage.setItem('darkMode', 'enabled')
}

function enableLightMode() {
  modeIcon.classList.remove('fa-solid', 'fa-sun')
  modeIcon.classList.add('fa-regular', 'fa-moon')
  console.log(modeIcon);
  modeType.innerText = "Dark Mode"
  document.body.classList.remove('dark-mode')
  localStorage.setItem('darkMode', 'disabled')
}

const savedMode = localStorage.getItem('darkMode');
if (savedMode === 'enabled') {
  enableDarkMode()
}

modeContainer.addEventListener("click", () => {
  document.body.classList.toggle('dark-mode')
  const isdarkModeEnabled = document.body.classList.contains('dark-mode')
  console.log(savedMode);
  console.log(isdarkModeEnabled);
  if(isdarkModeEnabled) {
    enableDarkMode()
  }
  else {
    enableLightMode()
  }
}); 


inputField.addEventListener("input", (e) => {
  const countryName = allCountriesData.filter((country) => {
   return  country.name.common.toLowerCase().includes(e.target.value.toLowerCase());
  });
  renderCountries(countryName)
});

function renderCountries(data) {
  countriesContainer.innerText = "";
  data.forEach((country) => {
    const countryCard = document.createElement("a");
    countryCard.classList.add("country-card");
    countryCard.href = `/countryData.html?name=${country.name.common}`;
    countryCard.innerHTML = `
          <img src="${country.flags.svg}" alt="${country.name.common} flag" />
          <div class="card-text">
            <h3 class="card-title">${country.name.common}</h3>
            <p><b>Population: </b>${country.population.toLocaleString(
              "en-IN"
            )}</p>
            <p><b>Region: </b>${country.region}</p>
            <p><b>Capital: </b>${
              country.capital ? country.capital?.[0] : ""
            }</p>
          </div>
        `;
    countriesContainer.append(countryCard);
  });
}
