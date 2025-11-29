import { db } from "../firebase.js";
import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";

const form = document.getElementById("studentForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    regdNo: form.regdNo.value,
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    gender: form.gender.value,
    dob: form.dob.value,
    bloodGroup: form.bloodGroup.value,
    passportNo: form.passportNo.value,
    aadhaarNo: form.aadhaarNo.value,
    panCard: form.panCard.value,
    apaarId: form.apaarId.value,
    nationality: form.nationality.value,
    religion: form.religion.value,
    category: form.category.value,
    languages: form.languages.value,
    homeAddress: form.homeAddress.value,
    parentPhone: form.parentPhone.value,
    studentPhone: form.studentPhone.value,
    email: form.email.value,
    transportMode: form.transportMode.value,
    residency: form.residency.value,
    areaName: form.areaName.value,
    fatherName: form.fatherName.value,
    fatherOccupation: form.fatherOccupation.value,
    motherName: form.motherName.value,
    motherTongue: form.motherTongue.value,
    ssc: {
      hallTicket: form.sscHallTicket.value,
      gradingType: form.sscGradingType.value,
      score: form.sscScore.value,
      year: form.sscYear.value,
      board: form.sscBoard.value,
      boardState: form.sscBoardState.value,
    },
    inter: {
      gradingType: form.interGradingType.value,
      score: form.interScore.value,
      year: form.interYear.value,
      stream: form.interStream.value,
      board: form.interBoard.value,
      boardState: form.interBoardState.value,
    },
    diploma: {
      gradingType: form.diplomaGradingType.value,
      score: form.diplomaScore.value,
      year: form.diplomaYear.value,
      college: form.diplomaCollege.value,
      board: form.diplomaBoard.value,
      branch: form.diplomaBranch.value,
    },
    btech: {
      gradingType: form.btechGradingType.value,
      year: form.btechYear.value,
      sgpa: form.btechSGPA.value,
      thirdYearCGPA: form.btech3rdYearCGPA.value,
      overallCGPA: form.btechOverallCGPA.value,
      university: form.btechUniversity.value,
    },
    entrance: {
      rankType: form.rankType.value,
      rank: form.rank.value,
      gapEducation: form.gapEducation.value,
      differentlyAbled: form.differentlyAbled.value,
    },
    certifications: form.certifications.value,
    submittedAt: new Date(),
  };

  try {
    await addDoc(collection(db, "students"), data);
    alert("Form submitted successfully!");
    form.reset();
  } catch (err) {
    console.error(err);
    alert("Error submitting form!");
  }
});
