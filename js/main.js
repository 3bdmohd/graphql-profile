import { login, logout, getJWT } from "./auth.js";
import { insertUserInfo } from "./profile.js";

const loginForm = document.getElementById("loginForm");
const logoutButton = document.getElementById("logoutButton");

const loginPanel = document.getElementById("loginPanel");
const profilePanel = document.getElementById("profilePanel");

const messageEl = document.getElementById("loginError");


// Login form.
loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    messageEl.textContent = "";

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        messageEl.textContent =
            "Please enter both your username and password.";
        return;
    }

    try {

        await login(username, password);

        // Clear the password field.
        document.getElementById("password").value = "";

        // Retrieve and display profile information.
        await insertUserInfo();

        // Show the profile only after loading succeeds.
        loginPanel.hidden = true;
        profilePanel.hidden = false;

    } catch (error) {

        logout();

        // Return to the login screen if anything fails.
        profilePanel.hidden = true;
        loginPanel.hidden = false;

        // Clear the password field.
        document.getElementById("password").value = "";

        messageEl.textContent =
            error.message || "Something went wrong. Please try again.";

        console.error("Login or profile loading error:", error);
    }
});


// Logout button.
logoutButton.addEventListener("click", () => {

    logout();

    profilePanel.hidden = true;
    loginPanel.hidden = false;

    document.getElementById("password").value = "";
    messageEl.textContent = "";
});


// Check whether the user is already logged in.
async function checkLogin() {

    if (!getJWT()) {
        return;
    }

    // Show the dashboard right away, while the data loads.
    loginPanel.hidden = true;
    profilePanel.hidden = false;

    try {

        await insertUserInfo();

    } catch (error) {

        console.error("Session restoration failed:", error);

        profilePanel.hidden = true;
        loginPanel.hidden = false;

        messageEl.textContent = error.message;
    }
}


// Run the session check once when the page loads.
checkLogin();
