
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
        fill: "#64748b"
    }, message);

    svg.appendChild(text);
}

// First graph: recent XP transactions.
export function drawXpGraph(projectXp) {

    const svg = document.getElementById("xpGraph");
    svg.innerHTML = "";

    if (!projectXp || projectXp.length === 0) {
        showGraphMessage(svg, "No recent XP transactions found.");
        return;
    }

    const validTransactions = projectXp.filter(obj =>
        obj &&
        typeof obj.amount === "number" &&
        Number.isFinite(obj.amount) &&
        obj.object &&
        typeof obj.object.name === "string"
    );

    if (validTransactions.length === 0) {
        showGraphMessage(svg, "No valid XP transactions found.");
        return;
    }

    const maxXp = Math.max(...validTransactions.map(obj => obj.amount));

    for (let i = 0; i < validTransactions.length; i++) {

        const obj = validTransactions[i];

        const y = 10 + (i * 75);
        const name = obj.object.name;
        const xp = obj.amount;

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


// Second graph: audit ratio donut chart.
export function drawAuditGraph(auditRatio) {

    const svg = document.getElementById("projectGraph");
    svg.innerHTML = "";

    if (
        typeof auditRatio !== "number" ||
        !Number.isFinite(auditRatio) ||
        auditRatio < 0
    ) {
        showGraphMessage(svg, "Audit information is unavailable.");
        return;
    }

    const upPercentage = auditRatio / (1 + auditRatio);
    const radius = 70;
    const circumference = 2 * Math.PI * radius;

    // Background circle.
    const backgroundCircle = createSVGElement("circle", {
        cx: "140",
        cy: "120",
        r: radius,
        fill: "none",
        stroke: "#e5e7eb",
        "stroke-width": "18"
    });

    svg.appendChild(backgroundCircle);

    // Blue progress circle.
    const progressCircle = createSVGElement("circle", {
        cx: "140",
        cy: "120",
        r: radius,
        fill: "none",
        stroke: "#4b83b5",
        "stroke-width": "18",
        "stroke-dasharray":
            `${upPercentage * circumference} ${circumference}`,
        "stroke-dashoffset": "0",
        transform: "rotate(-90 140 120)",
        "stroke-linecap": "round"
    });

    svg.appendChild(progressCircle);

    // Ratio in the middle.
    const ratioText = createSVGElement("text", {
        x: "140",
        y: "125",
        "text-anchor": "middle",
        "font-size": "25",
        "font-weight": "600",
        "font-family": "system-ui, sans-serif",
        fill: "#263445"
    }, auditRatio.toFixed(2));

    svg.appendChild(ratioText);

    // Legend indicators.
    const blueIndicator = createSVGElement("circle", {
        cx: "240",
        cy: "100",
        r: "6",
        fill: "#4b83b5"
    });

    const greyIndicator = createSVGElement("circle", {
        cx: "240",
        cy: "140",
        r: "6",
        fill: "#e5e7eb"
    });

    svg.appendChild(blueIndicator);
    svg.appendChild(greyIndicator);

    // Legend labels.
    const legend1 = createSVGElement("text", {
        x: "260",
        y: "105",
        "font-size": "15",
        "font-family": "system-ui, sans-serif",
        fill: "#263445"
    }, "Audits done");

    const legend2 = createSVGElement("text", {
        x: "260",
        y: "145",
        "font-size": "15",
        "font-family": "system-ui, sans-serif",
        fill: "#263445"
    }, "Audits received");

    svg.appendChild(legend1);
    svg.appendChild(legend2);
}
