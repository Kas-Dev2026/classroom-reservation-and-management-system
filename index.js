// Nejat — login form and role based navigation.
selectedRole = '';

roleButtons.forEach(function(button) {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', function() {
        selectedRole = button.dataset.role || '';
        roleButtons.forEach(function(otherButton) {
            const isSelected = otherButton === button;
            otherButton.classList.toggle('selected', isSelected);
            otherButton.setAttribute('aria-pressed', String(isSelected));
        });
        message.textContent = 'Selected role: ' + selectedRole;
        message.style.color = '#16794b';
    });
});

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const userId = userIdInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const destinations = {
        Student: 'am.html',
        'Class Representative': 'abd.html',
        Instructor: 'kas.html',
        'Classroom Coordinator': 'nej.html'
    };
    const destination = destinations[selectedRole];

    if (!destination) {
        message.textContent = 'Select a role before continuing.';
        message.style.color = '#b42318';
        roleButtons[0].focus();
        return;
    }
    if (!userId || !fullName) {
        message.textContent = 'Enter both your User ID and full name to continue.';
        message.style.color = '#b42318';
        return;
    }

    const query = new URLSearchParams({ role: selectedRole, id: userId, name: fullName });
    message.textContent = 'Opening your ' + selectedRole + ' dashboard…';
    message.style.color = '#3447a5';
    window.location.assign(destination + '?' + query.toString());
});
