const appointmentForm = document.querySelector("#appointment-form");

if (appointmentForm) {
    const dateInput = appointmentForm.querySelector("#preferred-date");
    const message = appointmentForm.querySelector("#form-message");
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);

    dateInput.min = localDate;

    appointmentForm.addEventListener("submit", (event) => {
        event.preventDefault();
        message.textContent =
            "Your details are complete, but this demo does not send or save requests. Please contact the hospital to book.";
    });
}
