
document.addEventListener("DOMContentLoaded", loadDashboard);

async function loadDashboard() {

    try {

        const bookings = await apiRequest(API_URL);

        document.getElementById("statTotal").textContent =
            bookings.length;

        document.getElementById("statConfirmed").textContent =
            bookings.filter(b => b.bookingStatus === "CONFIRMED").length;

        document.getElementById("statPending").textContent =
            bookings.filter(b => b.bookingStatus === "PENDING").length;

        const totalRent = bookings
            .filter(b => b.bookingStatus !== "CANCELLED")
            .reduce((sum, b) => sum + Number(b.rentAmount), 0);

        document.getElementById("statRent").textContent =
            "₹" + Math.round(totalRent).toLocaleString("en-IN");

        const recent = [...bookings]
            .sort((a, b) => Number(b.bookingId) - Number(a.bookingId))
            .slice(0, 5);

        document.getElementById("recentBookings").innerHTML =
            recent.map(b => `
                <tr>
                    <td>${escapeHtml(b.bookingId)}</td>
                    <td>${escapeHtml(b.customerName)}</td>
                    <td>${escapeHtml(b.hallName)}</td>
                    <td>${escapeHtml(b.eventDate)}</td>
                    <td>${money(b.rentAmount)}</td>
                    <td>${statusBadge(b.bookingStatus)}</td>
                </tr>
            `).join("");

        document.getElementById("emptyRecent")
            .classList.toggle("d-none", recent.length > 0);

    } catch (error) {

        showMessage("Dashboard error: " + error.message);

    }
}
