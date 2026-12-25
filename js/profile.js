
import { fetchGraphQL } from "./api.js";
import { drawXpGraph, drawAuditGraph } from "./graphs.js";

const userQuery = `{
    user {
        login
        auditRatio
        totalUp
        totalDown
    }
}`;

const userXp = `{
    transaction(
        where: {
            type: {
                _eq: "xp"
            }
        }
    ) {
        amount
        type
    }
}`;

const fiveProjects = `{
    transaction(
        where: {
            type: {
                _eq: "xp"
            }
        }
        order_by: {
            createdAt: desc
        }
        limit: 5
    ) {
        amount
        createdAt
        object {
            name
        }
    }
}`;


// Get user information.
async function userQueryResult() {

    const data = await fetchGraphQL(userQuery);

    if (!data.data || !Array.isArray(data.data.user) ||
        data.data.user.length === 0) {
        throw new Error("No user profile was found.");
    }

    return data.data.user[0];
}


// Get all XP transactions.
async function userXpQueryResult() {

    const data = await fetchGraphQL(userXp);

    if (!data.data || !Array.isArray(data.data.transaction)) {
        throw new Error("Could not retrieve your XP information.");
    }

    return data.data.transaction;
}


// Get the five most recent XP transactions.
async function projectXpResult() {

    const data = await fetchGraphQL(fiveProjects);

    if (!data.data || !Array.isArray(data.data.transaction)) {
        throw new Error("Could not retrieve your recent XP transactions.");
    }

    return data.data.transaction;
}


// Display the user's profile information.
export async function insertUserInfo() {

    const user = await userQueryResult();
    const transactions = await userXpQueryResult();
    const projectXp = await projectXpResult();

    const username = user.login;

    if (typeof username !== "string") {
        throw new Error("The username information is invalid.");
    }

    // Display username.
    document.getElementById("profileLogin").textContent = username;
    document.getElementById("usernameValue").textContent = username;

    // Calculate and display total XP.
    const totalXp = transactions.reduce((sum, obj) => {

        const amount = Number(obj.amount);

        return sum + (Number.isFinite(amount) ? amount : 0);

    }, 0);

    document.getElementById("xpValue").textContent =
        totalXp.toLocaleString();

    // Display audit ratio.
    if (
        typeof user.auditRatio === "number" &&
        Number.isFinite(user.auditRatio)
    ) {
        document.getElementById("auditValue").textContent =
            user.auditRatio.toFixed(2);
    } else {
        document.getElementById("auditValue").textContent =
            "Unavailable";
    }

    // Draw both graphs.
    drawXpGraph(projectXp);
    drawAuditGraph(user.auditRatio);
}
