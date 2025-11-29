import { db, auth } from "../firebase.js";
import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";
import {
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";

// Check admin login
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "adminLogin.html";
  }
});

const studentsTableBody = document.querySelector("#studentsTable tbody");
const downloadBtn = document.getElementById("downloadExcelBtn");
const logoutBtn = document.getElementById("logoutBtn");

// Fetch students data
async function fetchStudents() {
  const studentsCol = collection(db, "students");
  const snapshot = await getDocs(studentsCol);
  const students = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  // Clear table
  studentsTableBody.innerHTML = "";

  students.forEach((s, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${s.regdNo || ""}</td>
      <td>${s.firstName || ""}</td>
      <td>${s.lastName || ""}</td>
      <td>${s.gender || ""}</td>
      <td>${s.dob || ""}</td>
      <td>${s.bloodGroup || ""}</td>
      <td>${s.passportNo || ""}</td>
      <td>${s.aadhaarNo || ""}</td>
      <td>${s.panCard || ""}</td>
      <td>${s.apaarId || ""}</td>
      <td>${s.nationality || ""}</td>
      <td>${s.religion || ""}</td>
      <td>${s.category || ""}</td>
      <td>${s.languages || ""}</td>
      <td>${s.homeAddress || ""}</td>
      <td>${s.parentPhone || ""}</td>
      <td>${s.studentPhone || ""}</td>
      <td>${s.email || ""}</td>
      <td>${s.transportMode || ""}</td>
      <td>${s.residency || ""}</td>
      <td>${s.areaName || ""}</td>
      <td>${s.fatherName || ""}</td>
      <td>${s.fatherOccupation || ""}</td>
      <td>${s.motherName || ""}</td>
      <td>${s.motherTongue || ""}</td>
      <td>${s.ssc?.hallTicket || ""}</td>
      <td>${s.ssc?.gradingType || ""}</td>
      <td>${s.ssc?.score || ""}</td>
      <td>${s.ssc?.year || ""}</td>
      <td>${s.ssc?.board || ""}</td>
      <td>${s.ssc?.boardState || ""}</td>
      <td>${s.inter?.gradingType || ""}</td>
      <td>${s.inter?.score || ""}</td>
      <td>${s.inter?.year || ""}</td>
      <td>${s.inter?.stream || ""}</td>
      <td>${s.inter?.board || ""}</td>
      <td>${s.inter?.boardState || ""}</td>
      <td>${s.diploma?.gradingType || ""}</td>
      <td>${s.diploma?.score || ""}</td>
      <td>${s.diploma?.year || ""}</td>
      <td>${s.diploma?.college || ""}</td>
      <td>${s.diploma?.board || ""}</td>
      <td>${s.diploma?.branch || ""}</td>
      <td>${s.btech?.gradingType || ""}</td>
      <td>${s.btech?.year || ""}</td>
      <td>${s.btech?.sgpa || ""}</td>
      <td>${s.btech?.thirdYearCGPA || ""}</td>
      <td>${s.btech?.overallCGPA || ""}</td>
      <td>${s.btech?.university || ""}</td>
      <td>${s.entrance?.rankType || ""}</td>
      <td>${s.entrance?.rank || ""}</td>
      <td>${s.entrance?.gapEducation || ""}</td>
      <td>${s.entrance?.differentlyAbled || ""}</td>
      <td>${s.certifications || ""}</td>
      <td>${s.submittedAt?.toDate().toLocaleString() || ""}</td>
    `;

    studentsTableBody.appendChild(tr);
  });
}

// Download Excel
downloadBtn.addEventListener("click", () => {
  const table = document.getElementById("studentsTable");
  const wb = XLSX.utils.table_to_book(table, { sheet: "Students" });
  XLSX.writeFile(wb, "StudentsData.xlsx");
});

// Logout
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "adminLogin.html";
});

// Initial fetch
fetchStudents();
