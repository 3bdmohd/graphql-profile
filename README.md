# Reboot01 GraphQL Profile

A personal profile dashboard built using HTML, CSS, JavaScript and GraphQL. The project retrieves user information from the Reboot01 platform and displays it in a clean, responsive interface with SVG graphs.

## Project Overview

The purpose of this project is to learn how GraphQL works by creating a personal profile page that retrieves and displays information from the Reboot01 API.

Users can log in with their Reboot01 credentials and view their profile information and statistics.

## Features

- **Login system:** Authenticate using Reboot01 credentials.
- **JWT Authentication:** Use a JSON Web Token to authorize GraphQL requests.
- **Profile Information:** Display the user's ID, username, total XP and audit ratio.
- **XP Transactions Graph:** Display the five most recent XP transactions using an SVG bar graph.
- **Skills Radar Graph:** Visualize up to five distinct skills using an SVG radar chart.
- **Logout:** Allow users to end their session.
- **Error Handling:** Display useful messages when login or data retrieval fails.
- **Responsive Design:** Adapt the layout to different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- GraphQL
- SVG (Scalable Vector Graphics)
- Reboot01 Authentication API
- Reboot01 GraphQL API

## Project Structure

```text
graphql-profile/
│
├── index.html
├── style.css
├── README.md
│
└── js/
    ├── api.js
    ├── auth.js
    ├── graphs.js
    ├── main.js
    └── profile.js
```

### JavaScript Files

| File | Responsibility |
|---|---|
| `api.js` | Handles GraphQL requests and API communication. |
| `auth.js` | Handles login, JWT authentication and logout. |
| `graphs.js` | Creates and displays the SVG graphs. |
| `main.js` | Controls the main application flow and event listeners. |
| `profile.js` | Retrieves and displays the user's profile information. |

## How It Works

1. The user enters their Reboot01 username and password.
2. The authentication API verifies the credentials and returns a JWT.
3. JavaScript uses the JWT with Bearer Authentication when sending GraphQL requests.
4. The GraphQL API retrieves the requested profile information.
5. JavaScript processes the returned JSON data.
6. The profile information and SVG graphs are displayed on the page.

## GraphQL Queries

The project uses different types of GraphQL queries:

- **Normal queries:** Retrieve basic user information such as ID, username and audit ratio.
- **Argument-based queries:** Filter transactions using arguments such as `where`, `order_by` and `limit`.
- **Nested queries:** Retrieve related information, such as project names through `object { name }`.

## Running the Project Locally

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Run `index.html` using a local development server, such as Live Server.
4. Log in using your Reboot01 credentials.
5. View your profile information and statistics.

## API Endpoints

**Authentication API**

`https://learn.reboot01.com/api/auth/signin`

**GraphQL API**

`https://learn.reboot01.com/api/graphql-engine/v1/graphql`

## Deployment

The project is deployed using GitHub Pages.

After making changes to the project, commit and push them to the GitHub repository to update the deployed website.

---

**Author:** Abdalla Mohamed
