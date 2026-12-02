const whatsappNumber = "919566110352";

const bookingCarField = document.getElementById("booking-car");
const carSelectionForm = document.getElementById("carSelectionForm");

document.querySelectorAll(".car-card").forEach(function (card) {
    const carTitle = card.querySelector("h3, h4");
    const content = card.querySelector(".car-card-content");
    if (!carTitle || !content) {
        return;
    }

    const button = document.createElement("button");
    button.className = "car-select-button";
    button.type = "button";
    button.dataset.carName = carTitle.textContent.trim();
    button.setAttribute("aria-pressed", "false");
    button.textContent = "Select this car";
    content.append(button);
});

document.addEventListener("click", function (event) {
    const button = event.target.closest(".car-select-button");
    if (!button) {
        return;
    }

    const carName = button.dataset.carName;
    document.querySelectorAll(".car-select-button").forEach(function (option) {
        const isSelected = option === button;
        option.setAttribute("aria-pressed", String(isSelected));
        option.textContent = isSelected ? "Selected" : "Select this car";
    });

    if (bookingCarField) {
        bookingCarField.value = carName;
        document.getElementById("carSelectionStatus").textContent =
            carName + " selected. Add your dates and request the booking.";
        document.querySelector(".booking-form").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
        });
    } else if (carSelectionForm) {
        document.getElementById("selected-car").value = carName;
        carSelectionForm.querySelector('button[type="submit"]').disabled = false;
        document.getElementById("carSelectionStatus").textContent =
            carName + " selected. Use the button below to send your choice.";
        carSelectionForm.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
        });
    }
});

document.addEventListener("submit", function (event) {
    const form = event.target;
    if (!form.matches("form[data-whatsapp]")) {
        return;
    }

    event.preventDefault();

    const message = [form.dataset.whatsapp, ""];
    new FormData(form).forEach(function (value, name) {
        if (typeof value !== "string" || !value.trim()) {
            return;
        }

        const field = Array.from(form.elements).find(function (element) {
            return element.name === name
                && (element.type !== "radio" || element.checked)
                && (element.type !== "checkbox" || element.checked);
        });
        const groupLegend = field && field.type === "radio" && field.closest("fieldset")
            ? field.closest("fieldset").querySelector("legend")
            : null;
        const label = field && Array.from(form.querySelectorAll("label")).find(function (item) {
            return item.htmlFor === field.id;
        });
        const fieldName = groupLegend
            ? groupLegend.textContent.trim()
            : label
                ? label.textContent.trim()
                : name.replace(/[-_]/g, " ");
        message.push(fieldName + ": " + value.trim());
    });

    const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message.join("\n"));
    const whatsappWindow = window.open(whatsappUrl, "_blank");
    const status = form.querySelector('[role="status"]');

    if (status) {
        status.textContent = whatsappWindow
            ? "WhatsApp opened with your message ready. Tap Send in WhatsApp to deliver it."
            : "Your message is ready for WhatsApp, but the new tab was blocked. Allow pop-ups and submit again.";
    }

    if (whatsappWindow) {
        whatsappWindow.opener = null;
    }
}, true);
