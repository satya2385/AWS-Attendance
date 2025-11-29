<!DOCTYPE html>
<html lang="en">
  <head>
  </head>
  <body>
    <nav style="display: flex; justify-content: flex-end; padding: 10px 20px">
      <button
        onclick="window.location.href='adminLogin.html'"
        style="
          padding: 8px 16px;
          background: #09ec27;
          color: rgb(15, 15, 15);
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
        "
      ></button>
    </nav>
    <div class="form-container">
      <h2>Student Data</h2>
      <form id="studentForm">
        <!-- All fields as before -->
        <!-- Personal Details -->
        <h3>1. Personal Details</h3>
        <input type="text" id="regdNo" placeholder="Regd. No" required />
        <input type="text" id="firstName" placeholder="First Name" required />
        <input type="text" id="lastName" placeholder="Last Name" required />
        <select id="gender" required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input type="date" id="dob" required />
        <input type="text" id="bloodGroup" placeholder="Blood Group" />
        <input type="text" id="passportNo" placeholder="Passport Number" />
        <input type="text" id="aadhaarNo" placeholder="Aadhaar Number" />
        <input type="text" id="panCard" placeholder="PAN Card Number" />
        <input type="text" id="apaarId" placeholder="APAAR ID" />
        <input type="text" id="nationality" placeholder="Nationality" />
        <input type="text" id="religion" placeholder="Religion" />
        <input type="text" id="category" placeholder="Category / Caste" />
        <input type="text" id="languages" placeholder="Languages Known" />
        <input
          type="text"
          id="homeAddress"
          placeholder="Home Address (City, District, State, Zip)"
        />

        <!-- Contact Details -->
        <h3>2. Contact Details</h3>
        <input
          type="text"
          id="parentPhone"
          placeholder="Parent Phone"
          required
        />
        <input
          type="text"
          id="studentPhone"
          placeholder="Student Phone"
          required
        />
        <input type="email" id="email" placeholder="Email ID" required />

        <!-- Transport and Residency -->
        <h3>3. Transport and Residency</h3>
        <select id="transportMode" required>
          <option value="">Mode of Transport</option>
          <option value="College Bus">College Bus</option>
          <option value="Own Transport">Own Transport</option>
          <option value="Hostel">Hostel</option>
        </select>
        <select id="residency" required>
          <option value="">Day Scholar / Hosteler</option>
          <option value="Day Scholar">Day Scholar</option>
          <option value="Hosteler">Hosteler</option>
        </select>
        <input
          type="text"
          id="areaName"
          placeholder="If Day Scholar, Area Name"
        />

        <!-- Family Details -->
        <h3>4. Family Details</h3>
        <input type="text" id="fatherName" placeholder="Father’s Name" />
        <input
          type="text"
          id="fatherOccupation"
          placeholder="Father’s Occupation"
        />
        <input type="text" id="motherName" placeholder="Mother’s Name" />
        <input type="text" id="motherTongue" placeholder="Mother Tongue" />

        <!-- Academic Details -->
        <h3>5. Academic Details</h3>
        <h4>SSC / 10th</h4>
        <input
          type="text"
          id="sscHallTicket"
          placeholder="Hall Ticket Number"
        />
        <select id="sscGradingType">
          <option value="">Grading Type</option>
          <option value="Percentage">Percentage</option>
          <option value="GPA">GPA</option>
        </select>
        <input type="text" id="sscScore" placeholder="% / CGPA" />
        <input type="text" id="sscYear" placeholder="Year of Passing" />
        <input type="text" id="sscBoard" placeholder="Board / University" />
        <input
          type="text"
          id="sscBoardState"
          placeholder="Board / University State"
        />

        <h4>Intermediate / 12th</h4>
        <input type="text" id="interGradingType" placeholder="Grading Type" />
        <input type="text" id="interScore" placeholder="% / CGPA" />
        <input type="text" id="interYear" placeholder="Year of Passing" />
        <input type="text" id="interStream" placeholder="Stream" />
        <input type="text" id="interBoard" placeholder="Board / University" />
        <input
          type="text"
          id="interBoardState"
          placeholder="Board / University State"
        />

        <h4>Diploma (if any)</h4>
        <input type="text" id="diplomaGradingType" placeholder="Grading Type" />
        <input type="text" id="diplomaScore" placeholder="CGPA / %" />
        <input type="text" id="diplomaYear" placeholder="Year of Passing" />
        <input type="text" id="diplomaCollege" placeholder="College Name" />
        <input
          type="text"
          id="diplomaBoard"
          placeholder="Board / University & State"
        />
        <input type="text" id="diplomaBranch" placeholder="Branch" />

        <h4>B.Tech</h4>
        <input type="text" id="btechGradingType" placeholder="Grading Type" />
        <input
          type="text"
          id="btechYear"
          placeholder="Year of Joining (2020-2025)"
        />
        <input
          type="text"
          id="btechSGPA"
          placeholder="SGPA & Backlogs for Semesters 3-1, 3-2, 4-1"
        />
        <input
          type="text"
          id="btech3rdYearCGPA"
          placeholder="3rd Year CGPA & Backlogs"
        />
        <input
          type="text"
          id="btechOverallCGPA"
          placeholder="Overall CGPA up to 4-1 & Backlogs"
        />
        <input type="text" id="btechUniversity" placeholder="University" />

        <!-- Entrance Exam / Admission Details -->
        <h3>6. Entrance Exam / Admission Details</h3>
        <select id="rankType">
          <option value="">Rank Type</option>
          <option value="EAMCET">EAMCET</option>
          <option value="ECET">ECET</option>
          <option value="Management">Management</option>
        </select>
        <input type="text" id="rank" placeholder="Rank" />
        <input
          type="text"
          id="gapEducation"
          placeholder="Gap in Education (Years if any)"
        />
        <select id="differentlyAbled">
          <option value="">Differently Abled?</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <!-- Certifications -->
        <h3>7. Certifications</h3>
        <input
          type="text"
          id="certifications"
          placeholder="Any Certifications"
        />

        <button type="submit">Submit</button>
      </form>
      <p id="successMsg" class="success"></p>
    </div>

    <script type="module" src="js/studentForm.js"></script>
  </body>
</html>
