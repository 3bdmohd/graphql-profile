
import { getJWT } from "./auth.js";

const GRAPHQL_URL =
    "https://learn.reboot01.com/api/graphql-engine/v1/graphql";

export async function fetchGraphQL(query) {

    const JWT = getJWT();

import { getJWT } from "./auth.js";

const GRAPHQL_URL =
    "https://learn.reboot01.com/api/graphql-engine/v1/graphql";

export async function fetchGraphQL(query) {

    const JWT = getJWT();

    if (!JWT) {
        throw new Error("You are not logged in. Please log in again.");
    }

    let response;

    try {
        response = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                Authorization: "Bearer " + JWT,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query: query })
        });
    } catch {
        throw new Error("Could not connect to the profile service. Check your internet connection.");
    }

    if (response.status === 401) {
        throw new Error("Your session has expired. Please log in again.");
    }

    if (response.status === 403) {
        throw new Error("You do not have permission to access this information.");
    }

    if (!response.ok) {
        throw new Error("The profile service is temporarily unavailable. Please try again later.");
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("The profile service returned an invalid response.");
    }

    if (data.errors && data.errors.length > 0) {
        console.error("GraphQL error:", data.errors);
        throw new Error("Unable to retrieve your profile information. Please try again.");
    }

    return data;
}

    if (!JWT) {
        throw new Error("You are not logged in. Please log in again.");
    }

    let response;

    try {
        response = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                Authorization: "Bearer " + JWT,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query: query })
        });
    } catch {
        throw new Error("Could not connect to the profile service. Check your internet connection.");
    }

    if (response.status === 401) {
        throw new Error("Your session has expired. Please log in again.");
    }

    if (response.status === 403) {
        throw new Error("You do not have permission to access this information.");
    }

    if (!response.ok) {
        throw new Error("The profile service is temporarily unavailable. Please try again later.");
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("The profile service returned an invalid response.");
    }

    if (data.errors && data.errors.length > 0) {
        console.error("GraphQL error:", data.errors);
        throw new Error("Unable to retrieve your profile information. Please try again.");
    }

    return data;
}
