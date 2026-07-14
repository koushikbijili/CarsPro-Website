document.addEventListener("DOMContentLoaded", () => {
    const darkModeToggle = document.getElementById("darkModeToggle");

    const initTheme = () => {
        const savedTheme = localStorage.getItem("carwale_theme");
        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            darkModeToggle.innerText = "light_mode";
        } else {
            document.body.classList.remove("dark-theme");
            darkModeToggle.innerText = "dark_mode";
        }
    };

    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        localStorage.setItem("carwale_theme", isDark ? "dark" : "light");
        darkModeToggle.innerText = isDark ? "light_mode" : "dark_mode";
    });

    initTheme();
});