
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to KV.SON.WEDFILMS_!");

    const bookingForm = document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("clientName").value;
        const phone = document.getElementById("clientPhone").value;
        const eventType = document.getElementById("eventType").value;
        const date = document.getElementById("eventDate").value;
        const location = document.getElementById("eventLocation").value;

        const message =
            "Hello KV.SON.WEDFILMS_!\n\n" +
            "I want to enquire about a booking.\n\n" +
            "Name: " + name + "\n" +
            "Mobile: " + phone + "\n" +
            "Event: " + eventType + "\n" +
            "Date: " + (date || "Not decided") + "\n" +
            "Location: " + (location || "Not decided");

        const whatsappURL =
            "https://wa.me/918006128272?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

});
