// 9. VIEW AVAILABLE CLASSROOMS
// ============================================

function showAvailableClassrooms() {

    const availableRooms = classroomData.filter(function(room) {
        return room.status === "Available";
    });

    let rows = "";

    availableRooms.forEach(function(room) {

        rows += `
            <tr>
                <td>${room.roomCode}</td>
                <td>${room.building}</td>
                <td>${room.type}</td>
                <td>${room.capacity}</td>
                <td>${room.status}</td>
            </tr>
        `;

    });

    featureContent.innerHTML = `

        <h2>Available Classrooms</h2>

        <p>
            Available rooms: <strong>${availableRooms.length}</strong>
        </p>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Room Code</th>
                        <th>Building</th>
                        <th>Room Type</th>
                        <th>Capacity</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    ${rows || `
                        <tr>
                            <td colspan="5">No available classrooms found.</td>
                        </tr>
                    `}
                </tbody>

            </table>

        </div>

    `;

}


// ============================================
// 10. RESERVATION FORM
// ============================================

function showReservationForm(instructorMode = false) {

    const availableRooms = classroomData.filter(function(room) {
        return room.status === "Available";
    });

    let roomOptions = "";

    availableRooms.forEach(function(room) {

        roomOptions += `
            <option value="${room.roomCode}">
                ${room.roomCode} - ${room.building}
            </option>
        `;

    });

    featureContent.innerHTML = `

        <h2>
            ${instructorMode
                ? "Make Course Reservation"
                : "Make a Reservation"}
        </h2>

        <form id="reservationForm">

            <label for="courseName">Course Name</label>
            <input
                type="text"
                id="courseName"
                placeholder="Enter course name"
                required
            >

            <label for="instructorName">Instructor Name</label>
            <input
                type="text"
                id="instructorName"
                value="${instructorMode ? currentUserName : ""}"
                ${instructorMode ? "readonly" : ""}
                placeholder="Enter instructor name"
                required
            >

            <label for="roomCode">Classroom</label>
            <select id="roomCode" required>
                <option value="">Select Classroom</option>
                ${roomOptions}
            </select>

            <label for="reservationDate">Date</label>
            <input
                type="date"
                id="reservationDate"
                required
            >

            <label for="startTime">Start Time</label>
            <input
                type="time"
                id="startTime"
                required
            >

            <label for="endTime">End Time</label>
            <input
                type="time"
                id="endTime"
                required
            >

            <label for="department">Department</label>
            <input
                type="text"
                id="department"
                placeholder="Enter department"
                required
            >

            <label for="year">Year</label>
            <input
                type="number"
                id="year"
                min="1"
                max="7"
                placeholder="Enter year"
                required
            >

            <label for="semester">Semester</label>
            <select id="semester" required>
                <option value="">Select semester</option>
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
            </select>

            <label for="section">Section</label>
            <input
                type="text"
                id="section"
                placeholder="Enter section"
                required
            >

            <button type="submit">Submit Reservation</button>

        </form>

        <p id="reservationMessage" aria-live="polite"></p>

    `;

    // Prevent selecting past dates.
    const dateInput = document.getElementById("reservationDate");

    const today = new Date();

    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localToday;

    // Handle form submission.
    document.getElementById("reservationForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();
            handleReservation();

        });

}


// ============================================
// 11. HANDLE RESERVATION SUBMISSION
// ============================================

function handleReservation() {

    const courseName = document.getElementById("courseName").value.trim();

    const instructorName = document.getElementById("instructorName").value.trim();

    const roomCode = document.getElementById("roomCode").value;

    const date = document.getElementById("reservationDate").value;

    const startTime = document.getElementById("startTime").value;

    const endTime = document.getElementById("endTime").value;

    const department = document.getElementById("department").value.trim();

    const year = document.getElementById("year").value;

    const semester = document.getElementById("semester").value;

    const section = document.getElementById("section").value.trim();

    const resultMessage = document.getElementById("reservationMessage");


    // Check that end time is later than start time.
    if (endTime <= startTime) {

        resultMessage.textContent =
            "End time must be later than start time.";

        resultMessage.style.color = "red";

        return;

    }


    // Check classroom availability.
    const selectedRoom = classroomData.find(function(room) {
        return room.roomCode === roomCode;
    });

    if (!selectedRoom || selectedRoom.status !== "Available") {

        resultMessage.textContent =
            "This classroom is not available.";

        resultMessage.style.color = "red";

        return;

    }


    // Check room and instructor scheduling conflicts.
    const conflict = reservationData.some(function(reservation) {

        if (reservation.date !== date) {
            return false;
        }

        const existingStart = reservation.startTime;
        const existingEnd = reservation.endTime;

        if (!existingStart || !existingEnd) {
            return false;
        }

        const timeOverlaps =
            startTime < existingEnd &&
            endTime > existingStart;

        const existingRoom =
            reservation.roomCode || reservation.room;

        const sameRoom = existingRoom === roomCode;

        const sameInstructor =
            reservation.instructor.toLowerCase() ===
            instructorName.toLowerCase();

        return timeOverlaps && (sameRoom || sameInstructor);

    });


    if (conflict) {

        resultMessage.textContent =
            "Conflict: this room or instructor is already booked at that time.";

        resultMessage.style.color = "red";

        return;

    }


    // Create reservation object.
    const newReservation = {

        course: courseName,
        instructor: instructorName,
        room: roomCode,
        roomCode: roomCode,
        date: date,
        startTime: startTime,
        endTime: endTime,
        time: startTime + " - " + endTime,
        department: department,
        year: year,
        semester: semester,
        section: section

    };


    // Save reservation.
    reservationData.push(newReservation);
    saveReservationData();


    resultMessage.textContent =
        "Reservation submitted successfully!";

    resultMessage.style.color = "green";

    document.getElementById("reservationForm").reset();

}


// ============================================
// Class Representative dashboard owned by Abdellah.
const representativeOptions = [
    { title: "View Available Classrooms", description: "Find available classrooms." },
    { title: "Make Reservations", description: "Reserve a classroom for your class." },
    { title: "View Class Reservations", description: "See your class reservations." }
];

function showRepresentativeDashboard() {
    const params = new URLSearchParams(window.location.search);
    selectedRole = "Class Representative";
    currentUserId = params.get("id") || "";
    currentUserName = params.get("name") || selectedRole;
    dashboardTitle.textContent = selectedRole + " Dashboard";
    dashboardWelcome.textContent = "Welcome, " + currentUserName + "!";
    dashboardOptions.innerHTML = "";
    representativeOptions.forEach(function(option) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "dashboard-card";
        card.innerHTML = `<h4>${option.title}</h4><p>${option.description}</p><span>Open feature →</span>`;
        card.addEventListener("click", function() {
            dashboardHome.hidden = true;
            featureView.hidden = false;
            if (option.title === "View Available Classrooms") showAvailableClassrooms();
            else if (option.title === "Make Reservations") showReservationForm(false);
            else if (option.title === "View Class Reservations") showStudentReservations();
        });
        dashboardOptions.appendChild(card);
    });
    dashboard.hidden = false;
}

if (document.body.dataset.member === "abd") {
    showRepresentativeDashboard();
    backButton.addEventListener("click", function() {
        featureView.hidden = true;
        dashboardHome.hidden = false;
    });
    logoutButton.addEventListener("click", function() {
        window.location.href = "index.html";
    });
}