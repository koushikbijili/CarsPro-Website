document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const closeDrawer = document.getElementById("closeDrawer");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");
    const drawerLocationLink = document.getElementById("drawerLocationLink");
    const drawerLoginLink = document.getElementById("drawerLoginLink");

    const openMobileDrawer = () => {
        mobileDrawer.classList.add("active");
        drawerOverlay.classList.add("active");
    };

    const closeMobileDrawer = () => {
        mobileDrawer.classList.remove("active");
        drawerOverlay.classList.remove("active");
    };

    menuToggle.addEventListener("click", openMobileDrawer);
    closeDrawer.addEventListener("click", closeMobileDrawer);
    drawerOverlay.addEventListener("click", closeMobileDrawer);
    
    drawerLocationLink.addEventListener("click", () => {
        closeMobileDrawer();
        if (typeof openCityModalFunc === "function") openCityModalFunc();
    });
    
    drawerLoginLink.addEventListener("click", () => {
        closeMobileDrawer();
        if (typeof openLoginModal === "function") openLoginModal();
    });
});