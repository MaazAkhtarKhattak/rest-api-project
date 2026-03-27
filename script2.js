const countryName = new URLSearchParams(location.search).get("name");
console.log(countryName);


const mainContanier = document.querySelector(".country-detail");
const countryFlag = document.querySelector(".country-data-container img");
const countryTitle = document.querySelector(".card-title");
const nativeName = document.querySelector(".native-name")
const countryPopulation = document.querySelector(".country-population")
const countryRegion = document.querySelector(".country-region")
const countrySubRegion = document.querySelector(".country-sub-region")
const countryCapital = document.querySelector(".country-capital")
const domainName = document.querySelector(".domain-name")
const countryCurrency = document.querySelector(".currency-name")
const countryLanguages = document.querySelector(".country-language")
const borderCountries = document.querySelector(".border-countries")
const modeType = document.querySelector(".mode-type");

fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
  .then((response) => response.json())
  .then(([countryData]) => {
    countryFlag.src = countryData.flags.svg;
    countryTitle.innerText = countryData.name.common;
    nativeName.innerText = countryData.name.common
    countryPopulation.innerText = countryData.population
    countryRegion.innerText = countryData.region
    if(countryData.subregion) {
      countrySubRegion.innerText = countryData.subregion
    }
    if(countryData.capital) {
      countryCapital.innerText = countryData.capital[0]
    }
    if(countryData.tld) {
      domainName.innerText = countryData.tld.join(', ')
    }
    if(countryData.currencies) {
      countryCurrency.innerText = Object.values(countryData.currencies).map((currency) => {
        return currency.name
      }).join(', ')
    }
    if(countryData.languages) {
      countryLanguages.innerText = Object.values(countryData.languages).map((language) => {
        return language
      }).join(", ")
    }
    if(countryData.borders) {
      countryData.borders.forEach((border) => {
        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
        .then((res) => res.json())
        .then(([borderCountry]) =>  {
          const allAhref = document.createElement("a")
          allAhref.innerText = borderCountry.name.common
          allAhref.href = `countryData.html?name=${borderCountry.name.common}`
          borderCountries.append(allAhref)
        })
      })
    }
  })



const modeContainer = document.querySelector(".mode-container")
modeContainer.addEventListener("click", () => {
  document.body.classList.toggle('dark-mode')
  modeType.innerText = "Light Mode";
})