// ==================== THEME COLOR LOGIC ====================
function changeTheme(color) {
  // Update CSS Variable
  document.documentElement.style.setProperty("--theme-color", color);
}

// ==================== ACCORDION LOGIC ====================
function toggleCard(header) {
  const body = header.nextElementSibling;

  if (body.classList.contains("hidden")) {
    body.classList.remove("hidden");
    header.classList.add("active");
  } else {
    body.classList.add("hidden");
    header.classList.remove("active");
  }
}

// ==================== IMAGE UPLOAD ====================
function previewImage() {
  const fileInput = document.getElementById("imageInput");
  const formPreview = document.getElementById("form-img-preview");
  const cvPreview = document.getElementById("preview-image");
  const removeBtn = document.getElementById("btn-remove-img");

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      formPreview.src = e.target.result;
      cvPreview.src = e.target.result;
      removeBtn.style.display = "flex";
    };
    reader.readAsDataURL(fileInput.files[0]);
  }
}

function removeImage() {
  const fileInput = document.getElementById("imageInput");
  const formPreview = document.getElementById("form-img-preview");
  const cvPreview = document.getElementById("preview-image");
  const removeBtn = document.getElementById("btn-remove-img");
  const placeholder = "https://via.placeholder.com/150?text=Upload";

  fileInput.value = "";
  formPreview.src = placeholder;
  cvPreview.src = "https://via.placeholder.com/150";
  removeBtn.style.display = "none";
  event.stopPropagation();
}

// ==================== DYNAMIC FIELDS ====================
function addEmployment() {
  const container = document.getElementById("employment-container");
  const div = document.createElement("div");
  div.className = "dynamic-entry employment-entry";
  div.innerHTML = `
        <button type="button" class="btn-del-entry" onclick="this.parentElement.remove(); updateCV()"><i class="fa-solid fa-trash"></i></button>
        <div class="row">
            <input type="text" class="emp-company" placeholder="Company Name" oninput="updateCV()">
            <input type="text" class="emp-role" placeholder="Role" oninput="updateCV()">
        </div>
        <div class="row">
            <input type="text" class="emp-from" placeholder="From" oninput="updateCV()">
            <input type="text" class="emp-to" placeholder="To" oninput="updateCV()">
        </div>
        <textarea class="emp-desc" placeholder="Description" oninput="updateCV()"></textarea>
    `;
  container.appendChild(div);
}

function addProfQual() {
  const container = document.getElementById("prof-qual-container");
  const div = document.createElement("div");
  div.className = "dynamic-entry prof-entry";
  div.innerHTML = `
        <button type="button" class="btn-del-entry" onclick="this.parentElement.remove(); updateCV()"><i class="fa-solid fa-trash"></i></button>
        <div class="row">
            <input type="text" class="prof-uni" placeholder="University Name" oninput="updateCV()">
            <input type="text" class="prof-degree" placeholder="Degree Program" oninput="updateCV()">
        </div>
        <div class="row">
            <input type="text" class="prof-from" placeholder="From" oninput="updateCV()">
            <input type="text" class="prof-to" placeholder="To" oninput="updateCV()">
        </div>
    `;
  container.appendChild(div);
}

function addSubjectRow(containerId) {
  const container = document.getElementById(containerId);
  const div = document.createElement("div");
  const prefix = containerId.includes("al") ? "al" : "ol";
  div.className = `row ${prefix}-subject-row`;
  div.innerHTML = `
        <input type="text" class="${prefix}-sub" placeholder="Subject" oninput="updateCV()">
        <input type="text" class="${prefix}-res" placeholder="Result" oninput="updateCV()">
        <button class="btn-circle-del" onclick="this.parentElement.remove(); updateCV()">x</button>
    `;
  container.appendChild(div);
}

function addSkill() {
  const container = document.getElementById("skills-container");
  const div = document.createElement("div");
  div.className = "dynamic-entry skill-entry row";
  div.innerHTML = `
        <input type="text" class="skill-name" placeholder="Skill" oninput="updateCV()">
        <input type="number" class="skill-val" placeholder="%" oninput="updateCV()">
        <button class="btn-circle-del" onclick="this.parentElement.remove(); updateCV()">x</button>
    `;
  container.appendChild(div);
}

function addLanguage() {
  const container = document.getElementById("lang-container");
  const div = document.createElement("div");
  div.className = "dynamic-entry lang-entry row";
  div.innerHTML = `
        <input type="text" class="lang-name" placeholder="Language" oninput="updateCV()">
        <input type="number" class="lang-val" placeholder="%" oninput="updateCV()">
        <button class="btn-circle-del" onclick="this.parentElement.remove(); updateCV()">x</button>
    `;
  container.appendChild(div);
}

function addReference() {
  const container = document.getElementById("ref-container");
  const div = document.createElement("div");
  div.className = "dynamic-entry ref-entry";
  div.innerHTML = `
        <button type="button" class="btn-del-entry" onclick="this.parentElement.remove(); updateCV()"><i class="fa-solid fa-trash"></i></button>
        <div class="row">
            <input type="text" class="ref-name" placeholder="Name" oninput="updateCV()">
            <input type="text" class="ref-company" placeholder="Company" oninput="updateCV()">
        </div>
        <div class="row">
            <input type="text" class="ref-phone" placeholder="Phone" oninput="updateCV()">
            <input type="email" class="ref-email" placeholder="Email" oninput="updateCV()">
        </div>
        <input type="text" class="ref-desig" placeholder="Designation" class="full-width" oninput="updateCV()">
    `;
  container.appendChild(div);
}

// ==================== DATA MAPPING ====================
function updateCV() {
  const getVal = (id) => document.getElementById(id).value;
  const setText = (id, val, def) =>
    (document.getElementById(id).innerText = val || def);

  setText("p-firstName", getVal("firstName"), "W.K. ");
  setText("p-lastName", getVal("lastName"), "Perera");
  setText("p-designation", getVal("designation"), "Graphic Designer");
  setText("p-phone", getVal("phone"), "+1 234 567 8900");
  setText("p-email", getVal("email"), "abc@email.com");
  setText("p-address", getVal("address"), "Matara, Sri lanka");
  setText(
    "p-summary",
    getVal("summary"),
    "Creative professional with experience..."
  );

  // OTHER INFO
  const gender = getVal("gender");
  const dob = getVal("dob");
  const nat = getVal("nationality");
  const nic = getVal("nic");
  const civil = getVal("civilStatus");
  const ppt = getVal("passport");

  document.getElementById("p-personal-info-section").style.display =
    gender || dob || nat || nic || civil || ppt ? "block" : "none";

  const showBox = (id, val) => {
    const el = document.getElementById(id);
    if (val) {
      el.style.display = "block";
      el.querySelector(".c-val").innerText = val;
    } else {
      el.style.display = "none";
    }
  };

  showBox("p-gender-box", gender);
  showBox("p-dob-box", dob);
  showBox("p-nat-box", nat);
  showBox("p-nic-box", nic);
  showBox("p-civil-box", civil);
  showBox("p-passport-box", ppt);

  // Employment
  const empContainer = document.getElementById("p-employment-list");
  empContainer.innerHTML = "";
  document.querySelectorAll(".employment-entry").forEach((el) => {
    const company = el.querySelector(".emp-company").value;
    const role = el.querySelector(".emp-role").value;
    const from = el.querySelector(".emp-from").value;
    const to = el.querySelector(".emp-to").value;
    const desc = el.querySelector(".emp-desc").value;
    if (company || role) {
      empContainer.innerHTML += `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <h3 class="t-role">${role}</h3>
                    <p class="t-company">${company}</p>
                    <p class="t-date">${from} - ${to}</p>
                    <p class="t-desc">${desc}</p>
                </div>`;
    }
  });

  // Education
  const eduContainer = document.getElementById("p-education-list");
  eduContainer.innerHTML = "";
  document.querySelectorAll(".prof-entry").forEach((el) => {
    const uni = el.querySelector(".prof-uni").value;
    const degree = el.querySelector(".prof-degree").value;
    const from = el.querySelector(".prof-from").value;
    const to = el.querySelector(".prof-to").value;
    if (uni || degree) {
      eduContainer.innerHTML += `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <h3 class="t-role">${degree}</h3>
                    <p class="t-company">${uni}</p>
                    <p class="t-date">${from} - ${to}</p>
                </div>`;
    }
  });

  const alSchool = getVal("alSchool");
  if (alSchool) {
    let subjects = "";
    document.querySelectorAll(".al-subject-row").forEach((row) => {
      const sub = row.querySelector(".al-sub").value;
      const res = row.querySelector(".al-res").value;
      if (sub) subjects += `${sub}: ${res}, `;
    });
    if (subjects) subjects = subjects.slice(0, -2);
    eduContainer.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <h3 class="t-role">G.C.E Advanced Level</h3>
                <p class="t-company">${alSchool}</p>
                <p class="t-date">${getVal("alYear")}</p>
                <p class="t-desc">Subjects: ${subjects}</p>
            </div>`;
  }

  const olSchool = getVal("olSchool");
  if (olSchool) {
    let subjects = "";
    document.querySelectorAll(".ol-subject-row").forEach((row) => {
      const sub = row.querySelector(".ol-sub").value;
      const res = row.querySelector(".ol-res").value;
      if (sub) subjects += `${sub}: ${res}, `;
    });
    if (subjects) subjects = subjects.slice(0, -2);
    eduContainer.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <h3 class="t-role">G.C.E Ordinary Level</h3>
                <p class="t-company">${olSchool}</p>
                <p class="t-date">${getVal("olYear")}</p>
                <p class="t-desc">Subjects: ${subjects}</p>
            </div>`;
  }

  // Skills
  const skillList = document.getElementById("p-skills-list");
  skillList.innerHTML = "";
  document.querySelectorAll(".skill-entry").forEach((el) => {
    const name = el.querySelector(".skill-name").value;
    const val = el.querySelector(".skill-val").value || 50;
    if (name) {
      skillList.innerHTML += `
                <div class="skill-item">
                    <span>${name}</span>
                    <div class="progress-bar"><div class="progress" style="width: ${val}%;"></div></div>
                </div>`;
    }
  });

  // Languages
  const langList = document.getElementById("p-lang-list");
  langList.innerHTML = "";
  document.querySelectorAll(".lang-entry").forEach((el) => {
    const name = el.querySelector(".lang-name").value;
    const val = el.querySelector(".lang-val").value || 50;
    if (name) {
      langList.innerHTML += `
                <div class="skill-item">
                    <span>${name}</span>
                    <div class="progress-bar"><div class="progress" style="width: ${val}%;"></div></div>
                </div>`;
    }
  });

  // References
  const refList = document.getElementById("p-references-list");
  refList.innerHTML = "";
  document.querySelectorAll(".ref-entry").forEach((el) => {
    const name = el.querySelector(".ref-name").value;
    const company = el.querySelector(".ref-company").value;
    const phone = el.querySelector(".ref-phone").value;
    if (name) {
      refList.innerHTML += `
                <div class="ref-card">
                    <strong>${name}</strong>
                    <div>${company}</div>
                    <div>${phone}</div>
                </div>`;
    }
  });
}

// ==================== PDF DOWNLOAD FIX ====================
function downloadPDF() {
  const element = document.getElementById("cv-template");
  const btn = document.querySelector(".btn-download-top");
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';

  // UPDATED OPTIONS TO FIX PAGE BREAK AND BACKGROUND ISSUES
  const opt = {
    margin: 0,
    filename: "my_resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true }, // Higher scale for clarity, CORS for images
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["avoid-all", "css", "legacy"] }, // Smart page breaking
  };

  html2pdf()
    .set(opt)
    .from(element)
    .save()
    .then(() => {
      btn.innerHTML = originalText;
    })
    .catch((error) => {
      console.error("PDF Error:", error);
      btn.innerHTML = "Error!";
      setTimeout(() => (btn.innerHTML = originalText), 2000);
    });
}

// Initial Update
updateCV();
