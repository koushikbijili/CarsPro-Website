// State Management and Global Overlay Window Watchers
let compareList = [];
// Attach to the browser's global scope so all files can read/write the same array
window.compareList = window.compareList || [];
let currentCity = localStorage.getItem("carwale_selected_city") || "Select City";

document.addEventListener("DOMContentLoaded", () => {
    // Shared Background Overlay Click Close Handlers
    window.addEventListener("click", (e) => {
        const cityModal = document.getElementById("cityModal");
        const carDetailsModal = document.getElementById("carDetailsModal");
        const comparisonModal = document.getElementById("comparisonModal");
        const loginModal = document.getElementById("loginModal");

        if (e.target === cityModal && typeof closeCityModalFunc === "function") closeCityModalFunc();
        if (e.target === carDetailsModal && typeof closeSpecsModal === "function") closeSpecsModal();
        if (e.target === comparisonModal) comparisonModal.classList.remove("active");
        if (e.target === loginModal && typeof closeLoginModalFunc === "function") closeLoginModalFunc();
    });
});