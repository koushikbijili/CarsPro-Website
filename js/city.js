// Expose functions globally for cross-file linkage
let updateCityDisplay;
let openCityModalFunc;
let closeCityModalFunc;

document.addEventListener("DOMContentLoaded", () => {
    const cityModal = document.getElementById("cityModal");
    const cardCityBtn = document.getElementById("cardCityBtn");
    const locationToggle = document.getElementById("locationToggle");
    const currentCityText = document.getElementById("currentCityText");
    const closeCityModal = document.getElementById("closeCityModal");
    const citySearchInput = document.getElementById("citySearchInput");
    const cityItems = document.querySelectorAll(".city-item");
    const drawerLocationLink = document.getElementById("drawerLocationLink");

    updateCityDisplay = (cityName) => {
        currentCity = cityName;
        localStorage.setItem("carwale_selected_city", cityName);
        if (currentCityText) {
            currentCityText.innerText = cityName;
        }
        if (drawerLocationLink) {
            drawerLocationLink.innerHTML = `<span class="material-symbols-outlined">location_on</span> ${cityName}`;
        }
    };

    openCityModalFunc = () => {
        if (cityModal) {
            cityModal.classList.add("active");
            if (citySearchInput) {
                citySearchInput.value = "";
                filterCities("");
                citySearchInput.focus();
            }
        }
    };

    closeCityModalFunc = () => {
        if (cityModal) {
            cityModal.classList.remove("active");
        }
    };

    if (cardCityBtn) {
        cardCityBtn.addEventListener("click", openCityModalFunc);
    }
    if (locationToggle) {
        locationToggle.addEventListener("click", openCityModalFunc);
    }
    if (closeCityModal) {
        closeCityModal.addEventListener("click", closeCityModalFunc);
    }
    
    const filterCities = (query) => {
        cityItems.forEach(item => {
            const cityName = item.getAttribute("data-city").toLowerCase();
            if (cityName.includes(query.toLowerCase())) {
                item.style.display = "flex";
            } else {
                item.style.display = "none";
            }
        });
    };

    citySearchInput.addEventListener("input", (e) => filterCities(e.target.value));

    cityItems.forEach(item => {
        item.addEventListener("click", () => {
            const selectedCity = item.getAttribute("data-city");
            updateCityDisplay(selectedCity);
            closeCityModalFunc();
        });
    });

    // Initial load sync
    updateCityDisplay(currentCity);
});