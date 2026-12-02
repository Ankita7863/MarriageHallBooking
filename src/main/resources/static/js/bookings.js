
document.addEventListener("DOMContentLoaded", function () {

    const bookingBody = document.getElementById("bookingBody");
    const emptyNote = document.getElementById("emptyNote");

    if (!bookingBody) {
        console.error("bookingBody element not found in bookings.html");
        return;
    }

    // Load all bookings
    loadBookings();

    async function loadBookings() {
        try {
            const bookings = await apiRequest(API_URL);

            if (!Array.isArray(bookings)) {
                throw new Error("Invalid booking data received from server.");
            }

            bookingBody.innerHTML = bookings.map(b => `
                <tr>
                    <td>${escapeHtml(b.bookingId)}</td>
                    <td>${escapeHtml(b.customerName)}</td>
                    <td>${escapeHtml(b.hallName)}</td>
                    <td>${escapeHtml(b.eventDate)}</td>
                    <td>${escapeHtml(b.hallCapacity)}</td>
                    <td>${money(b.rentAmount)}</td>
                    <td>${statusBadge(b.bookingStatus)}</td>
                    <td>
                        <a class="btn btn-sm btn-outline-secondary"
                           href="/add-booking.html?id=${encodeURIComponent(b.bookingId)}">
                            Edit
                        </a>

                        <button class="btn btn-sm btn-outline-danger"
                                data-delete-id="${escapeHtml(b.bookingId)}">
                            Delete
                        </button>
                    </td>
                </tr>
            `).join("");

            if (emptyNote) {
                emptyNote.classList.toggle("d-none", bookings.length > 0);
            }

        } catch (error) {
            console.error("Booking loading error:", error);
            showMessage("Booking error: " + error.message);
        }
    }

    // Delete booking
    bookingBody.addEventListener("click", async function (event) {

        const button = event.target.closest("[data-delete-id]");

        if (!button) return;

        const id = button.dataset.deleteId;

        if (!confirm("Are you sure you want to delete this booking?")) {
            return;
        }

        try {
            button.disabled = true;

            await apiRequest(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            showMessage("Booking deleted successfully.", "success");

            await loadBookings();

        } catch (error) {
            console.error("Delete error:", error);
            showMessage("Delete failed: " + error.message);
            button.disabled = false;
        }
    });

});
