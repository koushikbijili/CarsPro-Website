// Expose function globally for the drawer link trigger
let openLoginModal;
let closeLoginModalFunc;

document.addEventListener("DOMContentLoaded", () => {
    const loginModal = document.getElementById("loginModal");
    const loginToggle = document.getElementById("loginToggle");
    const closeLoginModal = document.getElementById("closeLoginModal");
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabRegisterBtn = document.getElementById("tabRegisterBtn");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const authStatus = document.getElementById("authStatus");

    openLoginModal = () => {
        loginModal.classList.add("active");
        switchAuthTab("login");
        authStatus.innerText = "";
        authStatus.className = "auth-status";
    };

    closeLoginModalFunc = () => loginModal.classList.remove("active");

    loginToggle.addEventListener("click", openLoginModal);
    closeLoginModal.addEventListener("click", closeLoginModalFunc);

    const switchAuthTab = (tab) => {
        if (tab === "login") {
            tabLoginBtn.classList.add("active");
            tabRegisterBtn.classList.remove("active");
            loginForm.classList.add("active");
            registerForm.classList.remove("active");
        } else {
            tabLoginBtn.classList.remove("active");
            tabRegisterBtn.classList.add("active");
            loginForm.classList.remove("active");
            registerForm.classList.add("active");
        }
    };

    tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
    tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = document.getElementById("loginUserEmail").value;
        authStatus.innerText = `Welcome back, ${user}! Logging in...`;
        authStatus.className = "auth-status success";
        setTimeout(() => {
            closeLoginModalFunc();
            loginForm.reset();
            window.location.href = "index.html"; // Home page comes first upon logging in
        }, 1500);
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value;
        authStatus.innerText = `Account created for ${name}! Please login.`;
        authStatus.className = "auth-status success";
        setTimeout(() => {
            switchAuthTab("login");
            registerForm.reset();
        }, 1800);
    });
});