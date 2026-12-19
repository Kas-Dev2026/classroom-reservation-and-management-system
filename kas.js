// 14. INSTRUCTOR: VIEW TEACHING SCHEDULE
// ============================================

function showTeachingSchedule() {

    const myReservations = reservationData.filter(function(item) {

        return item.instructor.toLowerCase() ===
            currentUserName.toLowerCase();

    }).sort(function(a, b) {

        return (a.date + a.startTime).localeCompare(
            b.date + b.startTime
        );

    });


    if (myReservations.length === 0) {

        featureContent.innerHTML = `

            <h2>My Teaching Schedule</h2>

            <p>
                No teaching reservations were found for
                <strong>${currentUserName}</strong>.
            </p>

            <p>
                Use "Make Course Reservations" to add a course reservation.
            </p>

        `;

        return;

    }


    let rows = "";

    myReservations.forEach(function(item) {

        rows += `
            <tr>
                <td>${item.date}</td>
                <td>${item.course}</td>
                <td>${item.department}</td>
                <td>${item.year}</td>
                <td>${item.section}</td>
                <td>${item.roomCode || item.room}</td>
                <td>${item.time}</td>
            </tr>
        `;

    });


    featureContent.innerHTML = `

        <h2>My Teaching Schedule</h2>

        <p>
            Reservations assigned to
            <strong>${currentUserName}</strong>.
        </p>

        <div class="table-container">

            <table>

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Course</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Section</th>
                        <th>Room</th>
                        <th>Time</th>
                    </tr>
                </thead>

                <tbody>
                    ${rows}
                </tbody>

            </table>

        </div>

    `;

}


// ============================================
// Instructor dashboard owned by Kassahun (team leader).
const instructorDashboardOptions = [
    { title: "View Available Classrooms", description: "Find available classrooms." },
    { title: "Make Course Reservations", description: "Reserve rooms for your courses." },
    { title: "View Teaching Schedule", description: "See your teaching schedule." }
];

function showInstructorDashboard() {
    const params = new URLSearchParams(window.location.search);
    selectedRole = "Instructor";
    currentUserId = params.get("id") || "";
    currentUserName = params.get("name") || "Instructor";
    dashboardTitle.textContent = "Instructor Dashboard";
    dashboardWelcome.textContent = "Welcome, " + currentUserName + "!";
    dashboardOptions.innerHTML = "";
    instructorDashboardOptions.forEach(function(option) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "dashboard-card";
        card.innerHTML = `<h4>${option.title}</h4><p>${option.description}</p><span>Open feature →</span>`;
        card.addEventListener("click", function() {
            dashboardHome.hidden = true;
            featureView.hidden = false;
            if (option.title === "View Available Classrooms") showAvailableClassrooms();
            else if (option.title === "Make Course Reservations") showReservationForm(true);
            else if (option.title === "View Teaching Schedule") showTeachingSchedule();
        });
        dashboardOptions.appendChild(card);
    });
    dashboard.hidden = false;
}

if (document.body.dataset.member === "kas") {
    showInstructorDashboard();
    backButton.addEventListener("click", function() {
        featureView.hidden = true;
        dashboardHome.hidden = false;
    });
    logoutButton.addEventListener("click", function() {
        window.location.href = "index.html";
    });
}