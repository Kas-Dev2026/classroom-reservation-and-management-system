// 1. SELECT HTML ELEMENTS
// ============================================

const roleButtons = document.querySelectorAll(".role-button");

const message = document.getElementById("message");
const loginForm = document.getElementById("loginForm");
const userIdInput = document.getElementById("userId");
const fullNameInput = document.getElementById("fullName");

const welcomeSection = document.getElementById("welcomeSection");
const dashboard = document.getElementById("dashboard");
const dashboardTitle = document.getElementById("dashboardTitle");
const dashboardWelcome = document.getElementById("dashboardWelcome");

const dashboardOptions = document.getElementById("dashboardOptions");
const dashboardHome = document.getElementById("dashboardHome");
const featureView = document.getElementById("featureView");
const featureContent = document.getElementById("featureContent");

const logoutButton = document.getElementById("logoutButton");
const backButton = document.getElementById("backButton");


// ============================================
// 2. GLOBAL VARIABLES
// ============================================

let selectedRole = "";
let currentUserName = "";
let currentUserId = "";
let editingRoomCode = null;


// ============================================
// 3. SAMPLE CLASSROOM DATA
// ============================================

let classroomData = [
    {
        roomCode: "B101",
        building: "Block B",
        type: "Classroom",
        capacity: 40,
        status: "Available"
    },
    {
        roomCode: "B202",
        building: "Block B",
        type: "Computer Room",
        capacity: 30,
        status: "Available"
    },
    {
        roomCode: "C101",
        building: "Block C",
        type: "Classroom",
        capacity: 50,
        status: "Occupied"
    },
    {
        roomCode: "A101",
        building: "Block A",
        type: "Central Hall",
        capacity: 100,
        status: "Available"
    }
];


// ============================================
// 4. SAMPLE RESERVATION DATA
// ============================================

let reservationData = [
    {
        department: "Software Engineering",
        year: "3",
        semester: "1",
        section: "02",
        date: "2026-12-10",
        course: "Web Development",
        instructor: "Mr. Ahmed",
        room: "B101",
        roomCode: "B101",
        time: "08:00 - 10:00",
        startTime: "08:00",
        endTime: "10:00"
    },
    {
        department: "Software Engineering",
        year: "3",
        semester: "1",
        section: "02",
        date: "2026-12-11",
        course: "Database Systems",
        instructor: "Mr. Mohammed",
        room: "B202",
        roomCode: "B202",
        time: "10:00 - 12:00",
        startTime: "10:00",
        endTime: "12:00"
    },
    {
        department: "Computer Science",
        year: "2",
        semester: "1",
        section: "01",
        date: "2026-12-12",
        course: "Programming",
        instructor: "Ms. Sara",
        room: "C101",
        roomCode: "C101",
        time: "14:00 - 16:00",
        startTime: "14:00",
        endTime: "16:00"
    }
];


// ============================================

// Persist browser-side changes locally; sample arrays remain the first-run defaults.
try {
    const savedClassrooms = JSON.parse(localStorage.getItem("crms.classrooms.v1"));
    const savedReservations = JSON.parse(localStorage.getItem("crms.reservations.v1"));
    if (Array.isArray(savedClassrooms)) classroomData = savedClassrooms;
    if (Array.isArray(savedReservations)) reservationData = savedReservations;
} catch (error) {
    console.warn("CRMS local data could not be loaded; using sample data.", error);
}

function saveClassroomData() {
    try {
        localStorage.setItem("crms.classrooms.v1", JSON.stringify(classroomData));
    } catch (error) {
        console.warn("Classroom changes could not be saved in this browser.", error);
    }
}

function saveReservationData() {
    try {
        localStorage.setItem("crms.reservations.v1", JSON.stringify(reservationData));
    } catch (error) {
        console.warn("Reservation changes could not be saved in this browser.", error);
    }
}