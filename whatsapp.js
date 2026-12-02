const whatsappNumber = "919566110352";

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
