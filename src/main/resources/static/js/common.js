
const API_URL = "/api/v1/hall-bookings";

// Display navigation bar
function renderNavbar() {

    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    const current =
        window.location.pathname.split("/").pop() || "index.html";

    const links = [
        ["index.html", "Dashboard"],
        ["bookings.html", "Bookings"],
        ["reports.html", "Reports"],
        ["add-booking.html", "New Booking"]
    ];

    navbar.innerHTML = `
        <header class="site-header">
            <div class="container py-3">
                <h1 class="h3 mb-0">Marriage Hall Bookings</h1>
                <p class="header-sub mb-0">
                    Reserve halls, avoid double bookings, and review the calendar.
                </p>
            </div>
        </header>

        <nav class="navbar navbar-expand-md navbar-custom">
            <div class="container">

                <button class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav">
                    Menu
                </button>

                <div class="collapse navbar-collapse" id="mainNav">
                    <div class="navbar-nav">
                        ${links.map(([href, label]) => `
                            <a class="nav-link ${current === href ? "active" : ""}"
                               href="/${href}">
                                ${label}
                            </a>
                        `).join("")}
                    </div>
                </div>
            </div>
        </nav>
    `;
}

// Display messages
function showMessage(message, type = "danger") {

    const box = document.getElementById("alertBox");

    if (!box) return;

    box.innerHTML = `
        <div class="alert alert-${type}">
            ${escapeHtml(message)}
        </div>
    `;
}

// Prevent HTML injection
function escapeHtml(value) {

    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

// Format rent amount
function money(value) {

    return Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Display booking status
function statusBadge(status) {

    const value = String(status || "").toUpperCase();

    let css = "badge-cancelled";

    if (value === "CONFIRMED") css = "badge-confirmed";
    if (value === "PENDING") css = "badge-pending";

    return `
        <span class="badge-status ${css}">
            ${escapeHtml(value)}
        </span>
    `;
}

// Communicate with Spring Boot backend
async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.headers || {}),
            ...(options.body ? { "Content-Type": "application/json" } : {})
        }
    });

    const text = await response.text();

    let data = null;

    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = text;
    }

    if (!response.ok) {

        throw new Error(
            typeof data === "object" && data !== null
                ? data.message || data.error || JSON.stringify(data)
                : data || response.statusText
        );
    }

    return data;
}

// Load navbar after page loads
document.addEventListener("DOMContentLoaded", renderNavbar);
