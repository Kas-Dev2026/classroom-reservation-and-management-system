// Shared entry point maintained by the team leader.
roleButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedRole = button.dataset.role;
        message.textContent = "You selected: " + selectedRole;
        message.style.color = "green";
        roleButtons.forEach(function(otherButton) {
            otherButton.classList.remove("selected");
        });
        button.classList.add("selected");
    });
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!selectedRole) {
        message.textContent = "Please select your role first.";
        message.style.color = "red";
        return;
    }
    const userId = userIdInput.value.trim();
    const fullName = fullNameInput.value.trim();
    if (!userId || !fullName) {
        message.textContent = "Please enter your User ID and Full Name.";
        message.style.color = "red";
        return;
    }
    const routes = {
        "Student": "am.html",
        "Class Representative": "abd.html",
        "Classroom Coordinator": "nej.html",
        "Instructor": "kas.html"
    };
    const destination = routes[selectedRole];
    const params = new URLSearchParams({ role: selectedRole, id: userId, name: fullName });
    window.location.href = destination + "?" + params.toString();
});