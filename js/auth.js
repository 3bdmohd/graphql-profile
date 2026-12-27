
// Get the current JWT.
export function getJWT() {
    return sessionStorage.getItem("JWT");
}

// Log in using the user's credentials.
export async function login(username, password) {

    let encodedCredentials;

    try {
        encodedCredentials = btoa(username + ":" + password);
    } catch {
        throw new Error("The username or password contains unsupported characters.");
    }

    let response;

    try {
        response = await fetch(
            "https://learn.reboot01.com/api/auth/signin",
            {
                method: "POST",
                headers: {
                    Authorization: "Basic " + encodedCredentials
                }
            }
        );
    } catch {
        throw new Error("Unable to connect. Check your internet connection and try again.");
    }

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Incorrect username or password. Please try again.");
        }

        if (response.status === 403) {
            throw new Error("Access denied. Please check your account access.");
        }

        if (response.status === 429) {
            throw new Error("Too many login attempts. Please wait and try again.");
        }

        throw new Error("Login service is currently unavailable. Please try again later.");
    }

    const responseText = await response.text();

    let JWT;

    try {
        JWT = JSON.parse(responseText);
    } catch {
        JWT = responseText;
    }

    if (typeof JWT !== "string" || JWT.length === 0) {
        throw new Error("Login succeeded but no valid access token was received.");
    }

    sessionStorage.setItem("JWT", JWT);

    return JWT;
}

// Log out by clearing the JWT.
export function logout() {
    sessionStorage.removeItem("JWT");
}
