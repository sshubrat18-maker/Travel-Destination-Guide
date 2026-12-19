function checkEnquiry(event) {
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value;
    let place = document.getElementById("destination").value;
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("result");
    let draft = document.getElementById("draft");

    if (name === "" || message === "") {
        result.textContent = "Enter your name and question. Spaces alone do not count.";
        return;
    }

    // Replace this sample address with the guide's real enquiry address.
    let recipient = "hello@roamuttarakhand.example";
    let body = name + "\n" + email + "\n" + place + "\n" + message;
    draft.href = "mailto:" + recipient + "?subject=Travel%20enquiry&body=" + encodeURIComponent(body);
    draft.hidden = false;
    result.textContent = "Draft ready. Open it in your email app to review and send.";
}
