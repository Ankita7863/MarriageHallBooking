
document.addEventListener("DOMContentLoaded", () => {

    loadAllReports();

    document.getElementById("formDates")
        .addEventListener("submit", searchDates);

    document.getElementById("formCapacity")
        .addEventListener("submit", searchCapacity);

    document.getElementById("formStatus")
        .addEventListener("submit", searchStatus);

    document.getElementById("btnAll")
        .addEventListener("click", loadAllReports);

});


/* DISPLAY BOOKINGS IN ASCENDING BOOKING ID ORDER */

function displayReport(bookings, title) {

    // Sort every report result by Booking ID: 1, 2, 3, 4...
    bookings.sort((a, b) =>
        Number(a.bookingId) - Number(b.bookingId)
    );

    document.getElementById("reportTitle").textContent = title;

    document.getElementById("reportBody").innerHTML =

        bookings.map(b => `
            <tr>
                <td>${escapeHtml(b.bookingId)}</td>
                <td>${escapeHtml(b.customerName)}</td>
                <td>${escapeHtml(b.hallName)}</td>
                <td>${escapeHtml(b.eventDate)}</td>
                <td>${escapeHtml(b.hallCapacity)}</td>
                <td>${money(b.rentAmount)}</td>
                <td>${statusBadge(b.bookingStatus)}</td>
            </tr>
        `).join("");

    document.getElementById("emptyReport")
        .classList.toggle("d-none", bookings.length > 0);

}


/* SHOW ALL BOOKINGS */

async function loadAllReports() {

    try {

        const bookings = await apiRequest(API_URL);

        displayReport(bookings, "All Bookings");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY EVENT DATE */

async function searchDates(event) {

    event.preventDefault();

    const start = document.getElementById("repStart").value;
    const end = document.getElementById("repEnd").value;

    if (!start || !end || start > end) {

        showMessage("Select a valid date range.");
        return;

    }

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/dates?start=${start}&end=${end}`
        );

        displayReport(bookings, "Bookings by Date");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY CAPACITY */

async function searchCapacity(event) {

    event.preventDefault();

    const capacity = document.getElementById("repCapacity").value;

    if (!capacity || Number(capacity) < 0) {

        showMessage("Enter a valid capacity.");
        return;

    }

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/capacity?minCapacity=${capacity}`
        );

        displayReport(bookings, "Bookings by Capacity");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY BOOKING STATUS */

async function searchStatus(event) {

    event.preventDefault();

    const status = document.getElementById("repStatus").value;

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/status?status=${status}`
        );

        displayReport(bookings, "Bookings by Status: " + status);

    } catch (error) {

        showMessage(error.message);

    }

}
