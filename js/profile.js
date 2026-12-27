
import { fetchGraphQL } from "./api.js";
import { drawXpGraph, drawSkillGraph } from "./graphs.js";


// Query for the user's ID and username.
const userQuery = `{
    user {
        id
        login
        auditRatio
    }
}`;


// Query for all XP transactions.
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


// Query for the five most recent XP transactions.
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


// Query for skill transactions.
const skillQuery = `{
    transaction(
        where: {
            type: {
                _like: "skill_%"
            }
        }
        order_by: {
            createdAt: desc
        }
    ) {
        type
        amount
        createdAt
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


// Get skill transactions.
async function skillQueryResult() {

    const data = await fetchGraphQL(skillQuery);

    if (!data.data || !Array.isArray(data.data.transaction)) {
        throw new Error("Could not retrieve your skill information.");
    }

    return data.data.transaction;
}


// Display the user's profile information.
export async function insertUserInfo() {

    const user = await userQueryResult();
    const transactions = await userXpQueryResult();
    const projectXp = await projectXpResult();
    const skillTransactions = await skillQueryResult();

    const username = user.login;

    if (typeof username !== "string" || user.id == null) {
        throw new Error("The user ID or username information is invalid.");
    }

    // Display user ID.
    document.getElementById("userIdValue").textContent =
        String(user.id);

    // Display username.
    document.getElementById("profileLogin").textContent = username;
    document.getElementById("usernameValue").textContent = username;
    document.getElementById("auditRatioValue").textContent = Number(user.auditRatio).toFixed(2);

    // Calculate and display total XP.
    const totalXp = transactions.reduce((sum, obj) => {

        const amount = Number(obj.amount);

        return sum + (Number.isFinite(amount) ? amount : 0);

    }, 0);

    document.getElementById("xpValue").textContent =
        totalXp.toLocaleString();

    // Draw both graphs.
    drawXpGraph(projectXp);
    drawSkillGraph(skillTransactions);
}
