
document.addEventListener("DOMContentLoaded", async () => {

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (id) {
        await loadBooking(id);
    }

    document.getElementById("bookingForm")
        .addEventListener("submit", saveBooking);

});

async function loadBooking(id) {

    try {

        const b = await apiRequest(`${API_URL}/${id}`);

        document.getElementById("formTitle").textContent = "Edit Booking";
        document.getElementById("btnSave").textContent = "Update Booking";

        document.getElementById("bookingId").value = b.bookingId;
        document.getElementById("customerName").value = b.customerName;
        document.getElementById("hallName").value = b.hallName;
        document.getElementById("eventDate").value = b.eventDate;
        document.getElementById("hallCapacity").value = b.hallCapacity;
        document.getElementById("rentAmount").value = b.rentAmount;
        document.getElementById("bookingStatus").value = b.bookingStatus;

    } catch (error) {

        showMessage(error.message);

    }
}

async function saveBooking(event) {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const id = document.getElementById("bookingId").value;

    const booking = {

        customerName: document.getElementById("customerName").value.trim(),
        hallName: document.getElementById("hallName").value.trim(),
        eventDate: document.getElementById("eventDate").value,
        hallCapacity: Number(document.getElementById("hallCapacity").value),
        rentAmount: Number(document.getElementById("rentAmount").value),
        bookingStatus: document.getElementById("bookingStatus").value

    };

    try {

        await apiRequest(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(booking)
            }
        );

        alert(id ? "Booking updated successfully!" : "Booking added successfully!");

        window.location.href = "/bookings.html";

    } catch (error) {

        showMessage("Save failed: " + error.message);

    }
}
