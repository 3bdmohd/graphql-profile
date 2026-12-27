
const SVG_NS = "http://www.w3.org/2000/svg";


// Create an SVG element.
function createSVGElement(type, attributes, content = "") {

    const element = document.createElementNS(SVG_NS, type);

    for (const attribute in attributes) {
        element.setAttribute(attribute, attributes[attribute]);
    }

    element.textContent = content;

    return element;
}


// Display a message inside an SVG.
function showGraphMessage(svg, message) {

    svg.innerHTML = "";

    const text = createSVGElement("text", {
        x: "250",
        y: "200",
        "text-anchor": "middle",
        "font-size": "15",
        "font-family": "system-ui, sans-serif",
        fill: "#64748b"
    }, message);

    svg.appendChild(text);
}


// First graph: recent XP transactions.
export function drawXpGraph(projectXp) {

    const svg = document.getElementById("xpGraph");

    svg.innerHTML = "";

    svg.setAttribute("viewBox", "0 0 500 400");
    svg.setAttribute("width", "500");
    svg.setAttribute("height", "400");

    if (!projectXp || projectXp.length === 0) {
        showGraphMessage(svg, "No recent XP transactions found.");
        return;
    }

    const validTransactions = projectXp.filter(obj =>
        obj &&
        Number.isFinite(Number(obj.amount)) &&
        obj.object &&
        typeof obj.object.name === "string"
    );

    if (validTransactions.length === 0) {
        showGraphMessage(svg, "No valid XP transactions found.");
        return;
    }

    const maxXp = Math.max(
        ...validTransactions.map(obj => Number(obj.amount))
    );

    for (let i = 0; i < validTransactions.length; i++) {

        const obj = validTransactions[i];

        const y = 10 + (i * 75);
        const name = obj.object.name;
        const xp = Number(obj.amount);

        let width = maxXp > 0 ? (xp / maxXp) * 400 : 0;
        width = Math.max(width, xp > 0 ? 10 : 0);

        // Project name.
        const projectName = createSVGElement("text", {
            x: "20",
            y: y + 15,
            "font-size": "14",
            "font-weight": "600",
            "font-family": "system-ui, sans-serif",
            fill: "#263445"
        }, name.length > 35 ? name.slice(0, 32) + "..." : name);

        // XP amount.
        const xpText = createSVGElement("text", {
            x: "480",
            y: y + 15,
            "text-anchor": "end",
            "font-size": "13",
            "font-weight": "500",
            "font-family": "system-ui, sans-serif",
            fill: "#64748b"
        }, xp.toLocaleString() + " XP");

        // Grey background bar.
        const backgroundRect = createSVGElement("rect", {
            x: "20",
            y: y + 27,
            width: "460",
            height: "14",
            rx: "7",
            fill: "#e5e7eb"
        });

        // Blue XP bar.
        const xpRect = createSVGElement("rect", {
            x: "20",
            y: y + 27,
            width: width,
            height: "14",
            rx: "7",
            fill: "#4b83b5"
        });

        svg.appendChild(projectName);
        svg.appendChild(xpText);
        svg.appendChild(backgroundRect);
        svg.appendChild(xpRect);
    }
}


// Second graph: top five skills.

// Second graph: top five skills (radar chart).
export function drawSkillGraph(skillTransactions) {

    const svg = document.getElementById("skillGraph");

    svg.innerHTML = "";

    svg.setAttribute("viewBox", "0 0 500 400");
    svg.setAttribute("width", "500");
    svg.setAttribute("height", "400");

    if (!skillTransactions || skillTransactions.length === 0) {
        showGraphMessage(svg, "No skill progress data found.");
        return;
    }

    // Store the newest transaction for each skill.
    const latestSkills = new Map();

    for (const transaction of skillTransactions) {

        if (
            !transaction ||
            typeof transaction.type !== "string" ||
            !transaction.type.startsWith("skill_")
        ) {
            continue;
        }

        const amount = Number(transaction.amount);

        if (!Number.isFinite(amount)) {
            continue;
        }

        if (!latestSkills.has(transaction.type)) {

            const skillName = transaction.type
                .replace("skill_", "")
                .replace(/[_-]/g, " ")
                .replace(/\b\w/g, letter => letter.toUpperCase());

            latestSkills.set(transaction.type, {
                name: skillName,
                amount: amount
            });
        }
    }

    // Keep only the five most recently updated skills.
    const skills = Array.from(latestSkills.values()).slice(0, 5);

    if (skills.length === 0) {
        showGraphMessage(svg, "No valid skill progress data found.");
        return;
    }

    // Radar chart settings.
    const centerX = 250;
    const centerY = 190;
    const radius = 115;
    const maxValue = 100;

    const angleStep = (2 * Math.PI) / skills.length;
    const startAngle = -Math.PI / 2;

    // Convert a skill value into an SVG coordinate.
    function getPoint(index, value) {

        const angle = startAngle + (index * angleStep);

        const distance =
            (Math.max(0, Math.min(value, maxValue)) / maxValue) * radius;

        return {
            x: centerX + distance * Math.cos(angle),
            y: centerY + distance * Math.sin(angle)
        };
    }

    // Draw the radar background levels.
    for (let level = 1; level <= 4; level++) {

        const levelRadius = (radius / 4) * level;

        const points = skills.map((skill, index) => {

            const point = getPoint(index, level * 25);

            return `${point.x},${point.y}`;

        }).join(" ");

        const grid = createSVGElement("polygon", {
            points: points,
            fill: "none",
            stroke: "#dce3eb",
            "stroke-width": "1"
        });

        svg.appendChild(grid);
    }

    // Draw the axes and skill labels.
    for (let i = 0; i < skills.length; i++) {

        const outerPoint = getPoint(i, 100);

        const axis = createSVGElement("line", {
            x1: centerX,
            y1: centerY,
            x2: outerPoint.x,
            y2: outerPoint.y,
            stroke: "#cbd5e1",
            "stroke-width": "1"
        });

        svg.appendChild(axis);

        // Position labels outside the radar chart.
        const angle = startAngle + (i * angleStep);

        const labelX = centerX + (radius + 32) * Math.cos(angle);
        const labelY = centerY + (radius + 32) * Math.sin(angle);

        const label = createSVGElement("text", {
            x: labelX,
            y: labelY,
            "text-anchor": "middle",
            "dominant-baseline": "middle",
            "font-size": "13",
            "font-weight": "600",
            "font-family": "system-ui, sans-serif",
            fill: "#263445"
        }, skills[i].name);

        svg.appendChild(label);
    }

    // Create the shape representing the skill values.
    const skillPoints = skills.map((skill, index) => {

        const point = getPoint(index, skill.amount);

        return `${point.x},${point.y}`;

    }).join(" ");

    const skillArea = createSVGElement("polygon", {
        points: skillPoints,
        fill: "#4b83b5",
        "fill-opacity": "0.25",
        stroke: "#4b83b5",
        "stroke-width": "2"
    });

    svg.appendChild(skillArea);

    // Draw a circle at each skill value.
    for (let i = 0; i < skills.length; i++) {

        const point = getPoint(i, skills[i].amount);

        const circle = createSVGElement("circle", {
            cx: point.x,
            cy: point.y,
            r: "5",
            fill: "#4b83b5",
            stroke: "#ffffff",
            "stroke-width": "2"
        });

        svg.appendChild(circle);

        // Display the skill percentage.
        const percentage = createSVGElement("text", {
            x: point.x,
            y: point.y - 12,
            "text-anchor": "middle",
            "font-size": "11",
            "font-weight": "600",
            "font-family": "system-ui, sans-serif",
            fill: "#263445"
        }, skills[i].amount.toFixed(1) + "%");

        svg.appendChild(percentage);
    }
}

