/* =========================
   SECTION NAVIGATION
========================= */
function showSection(sectionId){
  document.querySelectorAll(".content").forEach(s => s.classList.remove("active"))
  document.getElementById(sectionId).classList.add("active")

  document.querySelectorAll(".menu li").forEach(i => i.classList.remove("active"))
  document.getElementById("nav-" + sectionId).classList.add("active")
}

/* =========================
   SIDEBAR
========================= */
function toggleSidebar(){
  document.getElementById("sidebar").classList.toggle("collapsed")
}

/* =========================
   THREE DOT MENU
========================= */
function toggleMenu(icon){
  const dropdown = icon.nextElementSibling;

  document.querySelectorAll('.dropdown').forEach(d => {
    if(d !== dropdown) d.style.display = 'none';
  });

  dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

document.addEventListener('click', function(e){
  if(!e.target.closest('.card-menu')){
    document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
  }
});

/* =========================
   DELETE STORAGE
========================= */
let deletedPatients = [];
let deletedDentists = [];
let deletedServices = [];
let deletedAppointments = [];
let dentistSchedules = [];
let editSchedules = [];
let dentists = [];
let deleteIndex = null;
let currentEditRow = null;
let currentPatientCard = null;
let currentDentistCard = null;


let currentRestoreType = "";


/* =========================
   DELETE CARD
========================= */
function deleteCard(btn){
  const patientCard = btn.closest('.patient-card');
  const dentistCard = btn.closest('.dentist-card');

  if(patientCard){
    deletedPatients.push(patientCard.cloneNode(true));
    patientCard.remove();
  }

  if(dentistCard){
    deletedDentists.push(dentistCard.cloneNode(true));
    dentistCard.remove();
  }
}

/* =========================
   DARK MODE (FIXED)
========================= */
const darkToggle = document.getElementById('darkModeToggle');

// Apply saved preference on load
if(localStorage.getItem('darkMode') === 'enabled'){
  document.body.classList.add('dark');
}

// Toggle dark mode
darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if(document.body.classList.contains('dark')){
    localStorage.setItem('darkMode', 'enabled');
  } else {
    localStorage.setItem('darkMode', 'disabled');
  }
});
/* =========================
   APPOINTMENTS
========================= */
function openAppointmentModal(){
  const modal = document.getElementById("appointmentModal");
  if (!modal) return;

  modal.style.display = "flex";

  // Load dropdown data safely
  if (typeof loadDentistDropdown === "function") {
    loadDentistDropdown();
  }

  if (typeof loadServiceDropdown === "function") {
    loadServiceDropdown();
  }
}
function closeAppointmentModal(){
  document.getElementById("appointmentModal").style.display = "none";
}

function addAppointment(){
  let patient = document.getElementById("a_patient").value;
  let dentist = document.getElementById("a_dentist").value;
  let service = document.getElementById("a_service").value;
  let date = document.getElementById("a_date").value;
  let time = document.getElementById("a_time").value;

  if(!patient || !dentist || !service || !date || !time){
    alert("Please fill all fields");
    return;
  }

  let formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  let [hour, minute] = time.split(":");
  hour = parseInt(hour);
  let ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;

  let formattedTime = `${hour}:${minute} ${ampm}`;

  let table = document.getElementById("appointmentTable");

  let newRow = `
    <tr>
      <td>${patient}</td>
      <td>${dentist}</td>
      <td>${service}</td>
      <td>${formattedDate}</td>
      <td>${formattedTime}</td>
      <td><span class="status pending">Pending</span></td>

      <!-- ✅ THIS FIXES YOUR PROBLEM -->
      <td class="action-cell">
        <div class="card-menu">
          <i class="bi bi-three-dots-vertical" onclick="toggleDropdown(this)"></i>
          <div class="dropdown">
            <button onclick="editAppointment(this)">Edit</button>
            <button onclick="deleteAppointment(this)">Delete</button>
          </div>
        </div>
      </td>
    </tr>
  `;

  table.insertAdjacentHTML("beforeend", newRow);

  closeAppointmentModal();
}
/*APPOINTMENT RESTORE */



/* TOGGLE DROPDOWN */
function toggleDropdown(icon) {
  const currentDropdown = icon.nextElementSibling;

  // CLOSE ALL OTHER DROPDOWNS
  document.querySelectorAll('.dropdown').forEach(drop => {
    if (drop !== currentDropdown) {
      drop.style.display = 'none';
    }
  });

  // TOGGLE CURRENT ONE
  currentDropdown.style.display =
    currentDropdown.style.display === 'block' ? 'none' : 'block';
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('.card-menu')) {
    document.querySelectorAll('.dropdown').forEach(drop => {
      drop.style.display = 'none';
    });
  }
});

/* DELETE APPOINTMENT*/
function deleteAppointment(btn) {
  const row = btn.closest('tr');
  const cells = row.querySelectorAll('td');

  const data = {
    patient: cells[0].innerText,
    dentist: cells[1].innerText,
    service: cells[2].innerText,
    date: cells[3].innerText,
    time: cells[4].innerText,
    status: cells[5].querySelector("span").className,
    statusText: cells[5].innerText
  };

  deletedAppointments.push(data);
  row.remove();
}


/* RENDER RESTORE LIST */

/* RECOVER */


/* PERMANENT DELETE */

/* OPEN/CLOSE RESTORE MODAL */


/* EDIT */
function editAppointment(btn){
  const row = btn.closest('tr');
  currentEditRow = row;

  const cells = row.querySelectorAll('td');

  loadDentistDropdown();
  loadServiceDropdown();

  document.getElementById('editPatient').value = cells[0].innerText;

  const dentistSelect = document.getElementById('editDentist');
  const serviceSelect = document.getElementById('editService');

  const dentistValue = cells[1].innerText.trim();
  const serviceValue = cells[2].innerText.trim();

  // ✅ FORCE MATCH DENTIST
  let foundDentist = false;
  for(let opt of dentistSelect.options){
    if(opt.value.trim() === dentistValue){
      opt.selected = true;
      foundDentist = true;
      break;
    }
  }

  // ✅ if NOT found → show placeholder
  if(!foundDentist){
    dentistSelect.selectedIndex = 0;
  }

  // ✅ FORCE MATCH SERVICE
  let foundService = false;
  for(let opt of serviceSelect.options){
    if(opt.value.trim() === serviceValue){
      opt.selected = true;
      foundService = true;
      break;
    }
  }

  if(!foundService){
    serviceSelect.selectedIndex = 0;
  }

  document.getElementById('editAppointmentModal').style.display = "flex";
}
/* SAVE EDIT */
function saveAppointment(){
  const cells = currentEditRow.querySelectorAll('td');

  const patient = document.getElementById('editPatient').value;
  const dentist = document.getElementById('editDentist').value;
  const service = document.getElementById('editService').value;
  const date = document.getElementById('editDate').value;
  const time = document.getElementById('editTime').value;

  // format date
  let formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  // format time
  let [hour, minute] = time.split(":");
  hour = parseInt(hour);
  let ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;

  let formattedTime = `${hour}:${minute} ${ampm}`;

  // update table
  cells[0].innerText = patient;
  cells[1].innerText = dentist;
  cells[2].innerText = service;
  cells[3].innerText = formattedDate;   // ✅ FIXED
  cells[4].innerText = formattedTime;   // ✅ FIXED

  closeEditModal();
}

/* CLOSE EDIT */
function closeEditModal(){
  document.getElementById('editAppointmentModal').style.display = "none";
}
/* =========================
   LOAD DENTISTS DROPDOWN
========================= */
function loadDentistDropdown(){
  const selects = [
    document.getElementById("a_dentist"),
    document.getElementById("editDentist")
  ];

  const cards = document.querySelectorAll(".dentist-card");

  selects.forEach(select => {
    if(!select) return;

    // ✅ proper placeholder
    select.innerHTML = `<option value="" disabled selected>Select Dentist</option>`;

    cards.forEach(card => {
      const name = card.dataset.name || card.querySelector("h3")?.innerText;

      if(name){
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
      }
    });

    // ✅ FORCE DEFAULT SELECTED
    if(select.options.length > 0){
      select.selectedIndex = 0;
    }
  });
}

/* =========================
   PATIENT MODAL
========================= */
function openAddPatientModal(){
  document.getElementById("addPatientModal").style.display = "flex";
}

function closeAddPatientModal(){
  document.getElementById("addPatientModal").style.display = "none";
}

/* =========================
   ADD PATIENT (FIXED)
========================= */
function addPatient(){
  let name = document.getElementById("p_name_input").value;
  let age = document.getElementById("p_age_input").value;
  let gender = document.getElementById("p_gender_input").value;
  let condition = document.getElementById("p_condition_input").value;
  let address = document.getElementById("p_address_input").value;
  let contact = document.getElementById("p_contact_input").value;

  if(!name || !age || !gender || !condition || !address || !contact){
    alert("Fill all fields");
    return;
  }

  let container = document.querySelector(".patient-grid");

  let card = document.createElement("div");
  card.className = "patient-card";

  card.dataset.name = name;
  card.dataset.age = age;
  card.dataset.gender = gender;
  card.dataset.condition = condition;
  card.dataset.address = address;
  card.dataset.contact = contact;

 card.innerHTML = `
  <div class="card-menu">
    <i class="bi bi-three-dots-vertical" onclick="toggleMenu(this)"></i>
    <div class="dropdown">
      <button onclick="openEditPatient(this)">Edit</button>
      <button onclick="deleteCard(this)">Delete</button>
    </div>
  </div>

  <i class="bi bi-person"></i>
  <h3>${name}</h3>
  <p>${gender}, ${age} yrs old</p>
  <button class="btn view" onclick="viewPatient(this)">View Info</button>
`;
  container.appendChild(card);
  closeAddPatientModal();
}

/* =========================
   DENTIST MODAL
========================= */
function openAddDentistModal(){
  document.getElementById("addDentistModal").style.display = "flex";
  dentistSchedules = [];
  updateDayOptions();
}

function closeAddDentistModal(){
  document.getElementById("addDentistModal").style.display = "none";
}

/* =========================
   ADD DENTIST (FIXED)
========================= */

// ===== GLOBAL DATA =====


// ===== ADD DENTIST =====
function addDentist() {
  const name = document.getElementById("d_name_input").value.trim();
  const specialty = document.getElementById("d_specialty_input").value.trim();
  const contact = document.getElementById("d_contact_input").value.trim();

  // prevent saving if user forgot to click Add Schedule
  if (
    document.getElementById("d_day").value ||
    document.getElementById("d_start_time").value ||
    document.getElementById("d_end_time").value
  ) {
    alert("Click 'Add Schedule' before saving");
    return;
  }

  if (!name || !specialty || !contact) {
    alert("Please fill all fields");
    return;
  }

  if (dentistSchedules.length === 0) {
    alert("Please add at least one schedule");
    return;
  }

  if (!/^[0-9]{11}$/.test(contact)) {
    alert("Contact number must be exactly 11 digits");
    return;
  }

  const newDentist = {
    name: name,
    specialty: specialty,
    contact: contact,
    schedules: [...dentistSchedules]
  };

  dentists.push(newDentist);

  renderDentists();

  // reset form
  document.getElementById("d_name_input").value = "";
  document.getElementById("d_specialty_input").value = "";
  document.getElementById("d_contact_input").value = "";

  dentistSchedules = [];
  renderSchedules();

  closeAddDentistModal();
}

// ===== ADD SCHEDULE =====
function addSchedule() {
  const day = document.getElementById("d_day");
  const start = document.getElementById("d_start_time");
  const end = document.getElementById("d_end_time");
  const errorEl = document.getElementById("scheduleError");

  // reset styles
  errorEl.style.display = "none";
  day.style.border = "";
  start.style.border = "";
  end.style.border = "";

  if (!day.value || !start.value || !end.value) {
    errorEl.style.display = "block";
    errorEl.textContent = "Please select day and time";

    // highlight missing fields
    if (!day.value) day.style.border = "1px solid red";
    if (!start.value) start.style.border = "1px solid red";
    if (!end.value) end.style.border = "1px solid red";

    return;
  }

  // ✅ PREVENT DUPLICATE DAYS
  



  // ✅ ADD SCHEDULE
  dentistSchedules.push({
    day: day.value,
    start: start.value,
    end: end.value
  });

  renderSchedules();

  // reset inputs
 resetScheduleInputs("d_");
}

// ===== SHOW SCHEDULE LIST =====
function renderSchedules() {
  const container = document.getElementById("scheduleList");
  if (!container) return;

  container.innerHTML = "";

  dentistSchedules.forEach((s, index) => {
    const div = document.createElement("div");
    div.className = "schedule-item";

    div.innerHTML = `
  <div class="schedule-row-inline">
    <span class="icon">📅</span>
    <span class="schedule-day">${s.day}</span>

    <span class="divider">•</span>

    <span class="icon">⏰</span>
    <span class="schedule-time">
      ${formatTime(s.start)} - ${formatTime(s.end)}
    </span>
  </div>

  <button onclick="removeSchedule(${index})">✖</button>
`;
    
    updateDayOptions();
    container.appendChild(div);
  });
}

// ===== REMOVE SCHEDULE =====
function removeSchedule(index) {
  dentistSchedules.splice(index, 1);
  renderSchedules();
  updateDayOptions(); // ✅ ADD THIS
}

// ===== FORMAT TIME (AM/PM SAFE) =====
function formatTime(time) {
  if (!time) return "";

  // 🚫 Prevent double AM/PM
  if (time.includes("AM") || time.includes("PM")) {
    return time;
  }

  let [hours, minutes] = time.split(":");
  hours = parseInt(hours);

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${hours}:${minutes} ${ampm}`;
}
// ===== RENDER DENTISTS =====
function renderDentists() {
  const container = document.getElementById("dentistList");
  if (!container) return;

  dentists.forEach((d) => {
    const scheduleHTML = d.schedules
      .map(s => s.day + " " + formatTime(s.start) + " - " + formatTime(s.end))
      .join(" | ");

    const div = document.createElement("div");
    div.className = "dentist-card";

    div.dataset.name = d.name;
    div.dataset.specialty = d.specialty;
    div.dataset.schedule = JSON.stringify(d.schedules);
    div.dataset.contact = d.contact;

    div.innerHTML = `
      <div class="card-menu">
        <i class="bi bi-three-dots-vertical" onclick="toggleMenu(this)"></i>
        <div class="dropdown">
          <button onclick="openEditDentist(this)">Edit</button>
          <button onclick="deleteCard(this)">Archive</button>
        </div>
      </div>

      <i class="bi bi-person-circle"></i>
      <h3>${d.name}</h3>
      <p>${d.specialty}</p>
      <button class="btn view" onclick="viewDentist(this)">View Info</button>
    `;

    container.appendChild(div);
  });


}

// AVAILABLE DAYS
function updateAvailableDays() {
  const selectedDays = [];

  // collect all selected days
  document.querySelectorAll(".schedule-row select").forEach(select => {
    if (select.value) {
      selectedDays.push(select.value);
    }
  });

  // disable already selected days
  document.querySelectorAll(".schedule-row select").forEach(select => {
    const currentValue = select.value;

    Array.from(select.options).forEach(option => {
      if (!option.value) return;

      // disable if already selected elsewhere
      option.disabled = selectedDays.includes(option.value) && option.value !== currentValue;
    });
  });
}

//RESET SCHEDULE INPUT
function resetScheduleInputs(prefix = "d_") {
  const day = document.getElementById(prefix + "day");
  const start = document.getElementById(prefix + "start_time");
  const end = document.getElementById(prefix + "end_time");

  if (day) day.value = "";
  if (start) {
    start.value = "";
    start.blur();
  }
  if (end) {
    end.value = "";
    end.blur();
  }
}
//UPDATE DAY OPTIONS

function updateDayOptions() {
  const daySelect = document.getElementById("d_day");

  if (!daySelect) return;

  const selectedDays = dentistSchedules.map(s => s.day);

  Array.from(daySelect.options).forEach(option => {
    if (!option.value) return;

    option.disabled = selectedDays.includes(option.value);
  });
}


function updateEditDayOptions() {
  const daySelect = document.getElementById("edit_d_day");
  if (!daySelect) return;

  const usedDays = editSchedules.map(s => s.substring(0, s.indexOf(" ")));

  Array.from(daySelect.options).forEach(option => {
    if (!option.value) return;

    option.disabled = usedDays.includes(option.value);
  });
}
/* =========================
   VIEW PATIENT
========================= */
function viewPatient(btn){
  const card = btn.closest(".patient-card");
  if(!card) return;

  // fallback-safe values
  const name = card.dataset.name || card.querySelector("h3")?.innerText || "Unknown";

  let gender = card.dataset.gender;
  let age = card.dataset.age;

  // fallback for old cards
  if(!gender || !age){
    const text = card.querySelector("p")?.innerText || "";
    const parts = text.split(",");
    gender = parts[0]?.trim() || "Not specified";
    age = parts[1]?.replace("yrs old","").trim() || "Not specified";
  }

  const condition = card.dataset.condition || "Not specified";
  const address = card.dataset.address || "Not specified";
  const contact = card.dataset.contact || "Not specified";

  // SET VALUES
  document.getElementById("p_name").innerText = name;
  document.getElementById("p_age").innerText = age;
  document.getElementById("p_gender").innerText = gender;
  document.getElementById("p_condition").innerText = condition;
  document.getElementById("p_address").innerText = address;
  document.getElementById("p_contact").innerText = contact;

  // SHOW MODAL
  document.getElementById("patientModal").style.display = "flex";
}

/* =========================
   VIEW DENTIST
========================= */

function viewDentist(btn){
  const card = btn.closest(".dentist-card");
  if(!card) return;

  const name = card.dataset.name || "Unknown";
  const specialty = card.dataset.specialty || "Not specified";
  const contact = card.dataset.contact || "Not specified";

  document.getElementById("d_name").innerText = name;
  document.getElementById("d_specialty").innerText = specialty;
  document.getElementById("d_contact").innerText = contact;

  const scheduleContainer = document.getElementById("d_schedule");
  scheduleContainer.innerHTML = "";

  let schedules = [];

  // ✅ TRY to parse JSON (new dentists)
  try {
    schedules = JSON.parse(card.dataset.schedule);
  } catch (e) {
    // ✅ fallback for old precreated dentists
    schedules = [card.dataset.schedule];
  }


  schedules.forEach(s => {


if (typeof s === "string") {
  // split "Monday | 9:00AM - 5:00PM"
const clean = s.replace("|", "").trim();

// split day from time
const firstSpace = clean.indexOf(" ");
let day = clean.substring(0, firstSpace);
let timeFull = clean.substring(firstSpace + 1);

// split start and end time
const timeParts = timeFull.split(" - ");

let start = timeParts[0] || "";
let end = timeParts[1] || "";

// rebuild properly
let time = `${start} - ${end}`;

  const card = document.createElement("div");
  card.className = "schedule-card";

  card.innerHTML = `
    <div class="schedule-row-inline">
      <span class="icon">📅</span>
      <span class="schedule-day">${day}</span>

      <span class="divider">•</span>

      <span class="icon">⏰</span>
      <span class="schedule-time">${time}</span>
    </div>
  `;

  scheduleContainer.appendChild(card);
  return;
}



    // ✅ Proper new format
const card = document.createElement("div");
card.className = "schedule-card";

card.innerHTML = `
  <div class="schedule-row-inline">
    <span class="icon">📅</span>
    <span class="schedule-day">${s.day}</span>

    <span class="divider">•</span>

    <span class="icon">⏰</span>
    <span class="schedule-time">
      ${formatTime(s.start)} - ${formatTime(s.end)}
    </span>
  </div>
`;

scheduleContainer.appendChild(card);

    });



  document.getElementById("dentistModal").style.display = "flex";
}


/* =========================
   SERVICES DROPDOWN
========================= */
function loadServiceDropdown(){
  const selects = [
    document.getElementById("a_service"),
    document.getElementById("editService")
  ];

  const services = ["Consultation","Cleaning","Extraction","Braces","Whitening"];

  selects.forEach(select => {
    if(!select) return;

    // ✅ proper placeholder
    select.innerHTML = `<option value="" disabled selected>Select Service</option>`;

    services.forEach(service => {
      const option = document.createElement("option");
      option.value = service;
      option.textContent = service;
      select.appendChild(option);
    });

    select.selectedIndex = 0;
  });
}


/* =========================
   LOAD EDIT DROPDOWNS (FIXED)
========================= */

function loadEditDentistDropdown(selectedValue){
  const select = document.getElementById("editDentist");

  select.innerHTML = '<option disabled>Select Dentist</option>';

  const cards = document.querySelectorAll(".dentist-card");

  cards.forEach(card => {
    const name = card.dataset.name;

    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;

    if(name === selectedValue){
      option.selected = true;
    }

    select.appendChild(option);
  });
}


function loadEditServiceDropdown(selectedValue){
  const select = document.getElementById("editService");

  select.innerHTML = '<option disabled>Select Service</option>';

  const rows = document.querySelectorAll("#serviceTable tr");

  rows.forEach(row => {
    const name = row.cells[0].innerText;

    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;

    if(name === selectedValue){
      option.selected = true;
    }

    select.appendChild(option);
  });
}
/* =========================
   SERVICE MODAL
========================= */
function openServiceModal(){
  document.getElementById("serviceModal").style.display = "flex";
}

function closeServiceModal(){
  document.getElementById("serviceModal").style.display = "none";
}

function prepareAddService(){
  document.getElementById("serviceName").value = "";
  document.getElementById("servicePrice").value = "";
  window.editingRow = null;
  openServiceModal();
}

/* =========================
   EDIT SERVICE
========================= */
function editService(btn){
  const row = btn.closest("tr");

  document.getElementById("serviceName").value = row.cells[0].innerText;
  document.getElementById("servicePrice").value =
    row.cells[1].innerText.replace("₱","");

  window.editingRow = row;
  openServiceModal();
}

/* =========================
   DELETE SERVICE
========================= */


/* =========================
   RESTORE MODAL
========================= */
function openRestoreModal(type){
  currentRestoreType = type;

  const modal = document.getElementById("restoreModal");
  const list = document.getElementById("restoreList");
  const title = document.querySelector("#restoreModal h2");

  modal.style.display = "flex";
  list.innerHTML = "";

  // ✅ Dynamic Title
  if(type === "patient"){
    title.innerText = "Restore Archived Patients";
  }
  else if(type === "dentist"){
    title.innerText = "Restore Archived Dentists";
  }
  else if(type === "service"){
    title.innerText = "Restore Archived Services";
  }
  else if(type === "appointment"){
    title.innerText = "Restore Archived Appointments";
  }
  else{
    title.innerText = "Restore Archived Items";
  }

  let items = [];

  if(type === "patient") items = deletedPatients;
  if(type === "dentist") items = deletedDentists;
  if(type === "service") items = deletedServices;
  if(type === "appointment") items = deletedAppointments;

  if(items.length === 0){
    list.innerHTML = "<p>No archived items</p>";
    return;
  }

  items.forEach((item, index) => {
    let name = "Unknown";

    if(type === "appointment"){
      name = item.patient + " - " + item.service;
    }
    else if(type === "service"){
      name = item.querySelector("td")?.innerText || "Service";
    }
    else{
      name =
        item.dataset?.name ||
        item.querySelector("h3")?.innerText ||
        "Unnamed";
    }

    const div = document.createElement("div");

    div.innerHTML = `
      <div class="restore-item">

        <span class="restore-name">${name}</span>

        <div class="restore-menu">
          <i class="bi bi-three-dots-vertical" onclick="toggleRestoreMenu(this)"></i>

          <div class="restore-dropdown">
            <button onclick="recoverItem(${index})" class="recover">
              Recover
            </button>
            <button onclick="openDeleteModal(${index})" class="delete">
              Delete Permanently
            </button>
          </div>
        </div>

      </div>
    `;

    list.appendChild(div);
  });
}

/* =========================
   RECOVER / DELETE PERMANENT
========================= */

function deleteRow(btn){
  const row = btn.closest("tr");

  // clone so it keeps working
  deletedServices.push(row.cloneNode(true));

  row.remove();
}

function deletePermanent(index){
  if(currentRestoreType === "patient"){
    deletedPatients.splice(index,1);
  }

  if(currentRestoreType === "dentist"){
    deletedDentists.splice(index,1);
  }

  if(currentRestoreType === "service"){
    deletedServices.splice(index,1);
  }

  if(currentRestoreType === "appointment"){ // ✅ ADD
    deletedAppointments.splice(index,1);
  }

  openRestoreModal(currentRestoreType);
}


function recoverItem(index){
  let item;

  if(currentRestoreType === "patient"){
    item = deletedPatients[index];
    document.querySelector(".patient-grid").appendChild(item);
    deletedPatients.splice(index,1);
  }

  if(currentRestoreType === "dentist"){
    item = deletedDentists[index];
    document.querySelector(".dentist-grid").appendChild(item);
    deletedDentists.splice(index,1);
  }

  if(currentRestoreType === "service"){
    item = deletedServices[index];
    document.getElementById("serviceTable").appendChild(item);
    deletedServices.splice(index,1);
  }

  if(currentRestoreType === "appointment"){
    item = deletedAppointments[index];

    const table = document.getElementById("appointmentTable");

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.patient}</td>
      <td>${item.dentist}</td>
      <td>${item.service}</td>
      <td>${item.date}</td>
      <td>${item.time}</td>
      <td><span class="${item.status}">${item.statusText}</span></td>
      <td class="action-cell">
        <div class="card-menu">
          <i class="bi bi-three-dots-vertical" onclick="toggleDropdown(this)"></i>
          <div class="dropdown">
            <button onclick="editAppointment(this)">Edit</button>
            <button onclick="deleteAppointment(this)">Delete</button>
          </div>
        </div>
      </td>
    `;

    table.appendChild(row);
    deletedAppointments.splice(index,1);
  }

  // 🔥 REFRESH LIST AFTER RECOVER
  openRestoreModal(currentRestoreType);
}



function closeAppointmentRestoreModal(){
  document.getElementById("appointmentRestoreModal").style.display = "none";
}


/* =========================
   ADD / UPDATE SERVICE
========================= */
function addService(){
  const name = document.getElementById("serviceName").value;
  const price = document.getElementById("servicePrice").value;

  if(!name || !price){
    alert("Fill all fields");
    return;
  }

  const table = document.getElementById("serviceTable");

  // ✅ UPDATE EXISTING
  if(window.editingRow){
    window.editingRow.cells[0].innerText = name;
    window.editingRow.cells[1].innerText = "₱" + price;
    window.editingRow = null;
    closeServiceModal();
    return;
  }

  // ✅ ADD NEW
  const newRow = table.insertRow();

  newRow.innerHTML = `
    <td>${name}</td>
    <td>₱${price}</td>
    <td>
      <button class="btn edit" onclick="editService(this)">
        <i class="bi bi-pencil"></i>
      </button>
      <button class="btn delete" onclick="deleteRow(this)">
        <i class="bi bi-trash"></i>
      </button>
    </td>
  `;

  closeServiceModal();
}



/* =========================
   ✅ FIXED APPOINTMENT RESTORE (FINAL)
========================= */

// OPEN MODAL (matches your HTML button)
function openAppointmentRestoreModal(){
  document.getElementById("appointmentRestoreModal").style.display = "flex";
  renderAppointmentRestoreList();
}

// CLOSE MODAL
function closeAppointmentRestoreModal(){
  document.getElementById("appointmentRestoreModal").style.display = "none";
}

// RENDER LIST
function renderAppointmentRestoreList(){
  const list = document.getElementById("appointmentRestoreList");
  list.innerHTML = "";

  if(deletedAppointments.length === 0){
    list.innerHTML = "<p>No deleted appointments</p>";
    return;
  }

  deletedAppointments.forEach((item, index) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <p>${item.patient} - ${item.service}</p>

      <button onclick="restoreAppointment(${index})">Recover</button>
      <button onclick="deleteAppointmentPermanent(${index})" class="delete">
        Delete Permanently
      </button>
    `;

    list.appendChild(div);
  });
}




function closeRestoreModal(){
  document.getElementById("restoreModal").style.display = "none";
}

function closeAppointmentRestoreModal(){
  document.getElementById("appointmentRestoreModal").style.display = "none";
}

function closeAppointmentModal(){
  document.getElementById("appointmentModal").style.display = "none";
}

function closeEditModal(){
  document.getElementById("editAppointmentModal").style.display = "none";
}

function toggleRestoreMenu(icon){
  const dropdown = icon.nextElementSibling;

  document.querySelectorAll('.restore-dropdown').forEach(d => {
    if(d !== dropdown) d.style.display = 'none';
  });

  dropdown.style.display =
    dropdown.style.display === 'block' ? 'none' : 'block';
}

// click outside to close
document.addEventListener('click', function(e){
  if(!e.target.closest('.restore-menu')){
    document.querySelectorAll('.restore-dropdown').forEach(d => {
      d.style.display = 'none';
    });
  }
});

  // close others

// ✅ FIXED PERMANENT DELETE
function permanentDeleteAppointmentFixed(index){
  deletedAppointments.splice(index,1);
  renderAppointmentRestoreList();
}
/* =========================
   SEARCH DENTIST
========================= */

function searchDentists(){
  const value = document.getElementById("dentistSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".dentist-card");

  cards.forEach(card => {
    const name = (card.dataset.name || "").toLowerCase();

    if(name.includes(value)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }
  });
}
/* =========================
   SEARCH PATIENT
========================= */

function searchPatients(){
  const value = document.getElementById("patientSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".patient-card");

  cards.forEach(card => {
    const name = (card.dataset.name || "").toLowerCase();

    if(name.includes(value)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }
  });
}

/* =========================
   SORT DENTIST
========================= */

function sortDentists(type){
  const container = document.querySelector(".dentist-grid");
  const cards = Array.from(container.querySelectorAll(".dentist-card"));

  cards.sort((a, b) => {
    if(type === "name"){
      return a.dataset.name.localeCompare(b.dataset.name);
    }

    if(type === "specialty"){
      return a.dataset.specialty.localeCompare(b.dataset.specialty);
    }

    return 0;
  });


  cards.forEach(card => container.appendChild(card));
}


/* =========================
   SORT PATIENT
========================= */
function sortPatients(type){
  const container = document.querySelector(".patient-grid");
  const cards = Array.from(container.querySelectorAll(".patient-card"));

  cards.sort((a, b) => {
    if(type === "name"){
      return a.dataset.name.localeCompare(b.dataset.name);
    }

    if(type === "age"){
      return parseInt(a.dataset.age) - parseInt(b.dataset.age);
    }

    return 0;
  });

  container.innerHTML = "";
  cards.forEach(card => container.appendChild(card));
}
/* =========================
   EDIT PATIENT
========================= */
function openEditPatient(btn){
  const card = btn.closest(".patient-card");
  currentPatientCard = card;

  document.getElementById("edit_p_name").value = card.dataset.name;
  document.getElementById("edit_p_age").value = card.dataset.age;
  document.getElementById("edit_p_gender").value = card.dataset.gender;
  document.getElementById("edit_p_condition").value = card.dataset.condition;
  document.getElementById("edit_p_address").value = card.dataset.address;
  document.getElementById("edit_p_contact").value = card.dataset.contact;

  document.getElementById("editPatientModal").style.display = "flex";
}
/* =========================
  SAVE PATIENT EDIT
========================= */
function savePatientEdit(){
  if(!currentPatientCard) return;

  const name = document.getElementById("edit_p_name").value;
  const age = document.getElementById("edit_p_age").value;
  const gender = document.getElementById("edit_p_gender").value;
  const condition = document.getElementById("edit_p_condition").value;
  const address = document.getElementById("edit_p_address").value;
  const contact = document.getElementById("edit_p_contact").value;

  // update dataset
  currentPatientCard.dataset.name = name;
  currentPatientCard.dataset.age = age;
  currentPatientCard.dataset.gender = gender;
  currentPatientCard.dataset.condition = condition;
  currentPatientCard.dataset.address = address;
  currentPatientCard.dataset.contact = contact;

  // update UI
  currentPatientCard.querySelector("h3").innerText = name;
  currentPatientCard.querySelector("p").innerText = `${gender}, ${age} yrs old`;

  closeEditPatientModal();
}
/* =========================
   CLOSE PATIENT EDIT MODAL
========================= */

function closeEditPatientModal(){
  document.getElementById("editPatientModal").style.display = "none";
}
/* =========================
   DENTIST EDIT MODAL
========================= */

let currentEditCard = null;


function openEditDentist(btn){
  const card = btn.closest(".dentist-card");
  if(!card) return;

  currentEditCard = card;

  // GET DATA
  const name = card.dataset.name;
  const specialty = card.dataset.specialty;
  const contact = card.dataset.contact;
  const schedule = card.dataset.schedule;

  // FILL INPUTS
  document.getElementById("edit_d_name_input").value = name;
  document.getElementById("edit_d_specialty_input").value = specialty;
  document.getElementById("edit_d_contact_input").value = contact;

  // RESET SCHEDULES
  editSchedules = [];

  // SPLIT MULTIPLE SCHEDULES
  if(schedule){
    try {
  const parsed = JSON.parse(schedule);

  editSchedules = parsed.map(s =>
  `${s.day} ${formatTime(s.start)} - ${formatTime(s.end)}`
);
} catch {
  editSchedules = [schedule]; // fallback old data
}
  }

  renderEditSchedules();

  updateEditDayOptions();

  // OPEN MODAL
  document.getElementById("editDentistModal").style.display = "flex";
}

/* =========================
   SAVE DENTIST EDIT MODAL
========================= */
function saveEditedDentist(){
  if(!currentEditCard) return;

  const name = document.getElementById("edit_d_name_input").value;
  const specialty = document.getElementById("edit_d_specialty_input").value;
  const contact = document.getElementById("edit_d_contact_input").value;

  if(!name || !specialty || !contact || editSchedules.length === 0){
    alert("Please fill all fields");
    return;
  }

  // UPDATE DATASET
  currentEditCard.dataset.name = name;
  currentEditCard.dataset.specialty = specialty;
  currentEditCard.dataset.contact = contact;
  currentEditCard.dataset.schedule = JSON.stringify(
  editSchedules.map(s => {
    // convert string → object
    const firstSpace = s.indexOf(" ");
    const day = s.substring(0, firstSpace);
    const time = s.substring(firstSpace + 1);

    const times = time.split("-");

    return {
      day: day,
      start: times[0]?.trim(),
      end: times[1]?.trim()
    };
  }).filter(Boolean)
);

  // UPDATE UI
  currentEditCard.querySelector("h3").innerText = name;
  currentEditCard.querySelector("p").innerText = specialty;

  closeEditDentistModal();
}
/* =========================
   CLOSE DENTIST EDIT MODAL
========================= */
function closeEditDentistModal(){
  document.getElementById("editDentistModal").style.display = "none";
}



/* =========================
   NOTIF MODAL
========================= */

const notifWrapper = document.getElementById("notifBell");
const notifPanel = document.getElementById("notifPanel");

const accountWrapper = document.getElementById("accountIcon");
const accountPanel = document.getElementById("accountPanel");

const duration = 250; // fade duration matches CSS

// Toggle function for panels
function togglePanel(panel, otherPanel) {
  const isOpen = panel.style.opacity === "1";
  if (isOpen) {
    panel.style.opacity = 0;
    panel.style.pointerEvents = "none";
  } else {
    panel.style.opacity = 1;
    panel.style.pointerEvents = "auto";
    if (otherPanel) {
      otherPanel.style.opacity = 0;
      otherPanel.style.pointerEvents = "none";
    }
  }
}

// Click events
notifWrapper.addEventListener("click", (e) => {
  e.stopPropagation();
  togglePanel(notifPanel, accountPanel);
});

accountWrapper.addEventListener("click", (e) => {
  e.stopPropagation();
  togglePanel(accountPanel, notifPanel);
});

// Click outside closes both
document.addEventListener("click", () => {
  notifPanel.style.opacity = 0;
  notifPanel.style.pointerEvents = "none";
  accountPanel.style.opacity = 0;
  accountPanel.style.pointerEvents = "none";
});


/* =========================
   SEE ALL NOTIFICATIONS (MODAL)
========================= */

function openNotifModal(){
  const modal = document.getElementById("notifModal");
  const container = document.getElementById("allNotifContainer");

  // 🔥 GET CURRENT NOTIFICATIONS
  const notifItems = document.querySelector(".notif-items");

  if(!notifItems){
    console.error("notif-items not found!");
    return;
  }

  // 🔥 CLONE (SAFE - keeps original intact)
  container.innerHTML = notifItems.innerHTML;

  // 🔥 SHOW MODAL
  modal.style.display = "flex";

  // 🔥 CLOSE DROPDOWN PANEL (IMPORTANT UX FIX)
  notifPanel.style.opacity = 0;
  notifPanel.style.pointerEvents = "none";
}


/* CLOSE MODAL */
function closeNotifModal(){
  document.getElementById("notifModal").style.display = "none";
}

// CREATE DENTIST
function createDentist() {
  const name = document.querySelector('#account input[placeholder="Enter dentist name"]').value;
  const email = document.querySelector('#account input[placeholder="Enter email"]').value;
  const username = document.querySelector('#account input[placeholder="Create username"]').value;
  const password = document.querySelector('#account input[placeholder="Create password"]').value;

  if (!name || !email || !username || !password) {
    alert("Please fill all fields");
    return;
  }

  const table = document.getElementById("dentistTable");

  const row = document.createElement("tr");
  row.innerHTML = `
  <td>${name}</td>
  <td>${email}</td>
  <td>${username}</td>
  <td style="display:none;">${password}</td>
  <td>
    <button class="btn edit" onclick="editAccount(this)">Edit</button>
    <button class="btn delete" onclick="deleteDentist(this)">Delete</button>
  </td>
`;

  table.appendChild(row);
}

// DELETE DENTIST ACCOUNT
function deleteDentist(btn) {
  const row = btn.closest("tr");

  if (confirm("Are you sure you want to delete this account?")) {
    row.remove();
  }
}
// EDIT DENTIST ACCOUNT

let currentRow = null;

function editAccount(btn) {
  currentRow = btn.closest("tr");
  const cells = currentRow.querySelectorAll("td");

  document.getElementById("editName").value = cells[0].innerText;
  document.getElementById("editEmail").value = cells[1].innerText;
  document.getElementById("editUsername").value = cells[2].innerText;

  // ✅ SHOW CURRENT PASSWORD
  const currentPassword = cells[3] ? cells[3].innerText : "";
  document.getElementById("currentPassword").value = currentPassword || "No password set";

  // clear inputs
  document.getElementById("editPassword").value = "";
  document.getElementById("confirmPassword").value = "";

  // ✅ OPEN CORRECT MODAL
  document.getElementById("editAccountModal").style.display = "flex";
}

function saveDentist() {
  if (!currentRow) return;

  const name = document.getElementById("editName").value.trim();
  const email = document.getElementById("editEmail").value.trim();
  const username = document.getElementById("editUsername").value.trim();

  const newPassword = document.getElementById("editPassword").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!name || !email || !username) {
    alert("Please fill all required fields");
    return;
  }

  // ✅ PASSWORD VALIDATION
  if (newPassword !== "" && newPassword !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const cells = currentRow.querySelectorAll("td");

  // update table
  cells[0].innerText = name;
  cells[1].innerText = email;
  cells[2].innerText = username;

  // ✅ update password ONLY if entered
  if (newPassword !== "") {
    cells[3].innerText = newPassword;
  }

  closeAccountModal();
}

function closeAccountModal() {
  document.getElementById("editAccountModal").style.display = "none";
  currentRow = null;
}


// CLICK OUTSIDE TO CLOSE (UPDATED ID)
window.addEventListener("click", function(e) {
  const modal = document.getElementById("editAccountModal");
  if (e.target === modal) {
    closeAccountModal();
  }
});

function openDeleteModal(index){
  deleteIndex = index;

  let items = [];

  if(currentRestoreType === "patient") items = deletedPatients;
  if(currentRestoreType === "dentist") items = deletedDentists;
  if(currentRestoreType === "service") items = deletedServices;
  if(currentRestoreType === "appointment") items = deletedAppointments;

  let name = "this item";

  if(currentRestoreType === "appointment"){
    name = items[index]?.patient + " - " + items[index]?.service;
  } else if(currentRestoreType === "service"){
    name = items[index]?.querySelector("td")?.innerText || "Service";
  } else {
    name =
      items[index]?.dataset?.name ||
      items[index]?.querySelector("h3")?.innerText ||
      "Item";
  }

  document.getElementById("deleteMessage").innerText =
    `Are you sure you want to permanently delete "${name}"?\nThis action cannot be undone.`;

  document.getElementById("deleteConfirmModal").style.display = "flex";
}

function closeDeleteModal(){
  document.getElementById("deleteConfirmModal").style.display = "none";
  deleteIndex = null;
}

function confirmDelete(){
  if(deleteIndex === null) return;

  if(currentRestoreType === "patient"){
    deletedPatients.splice(deleteIndex,1);
  }

  if(currentRestoreType === "dentist"){
    deletedDentists.splice(deleteIndex,1);
  }

  if(currentRestoreType === "service"){
    deletedServices.splice(deleteIndex,1);
  }

  if(currentRestoreType === "appointment"){
    deletedAppointments.splice(deleteIndex,1);
  }

  closeDeleteModal();
  openRestoreModal(currentRestoreType); // refresh list
}

function editAddSchedule(){
  const daySelect = document.getElementById("edit_d_day");
  const startInput = document.getElementById("edit_d_start_time");
  const endInput = document.getElementById("edit_d_end_time");
  const errorEl = document.getElementById("editScheduleError");

  const day = daySelect.value;
  const start = startInput.value;
  const end = endInput.value;

  // reset
  errorEl.style.display = "none";
  daySelect.style.border = "";
  startInput.style.border = "";
  endInput.style.border = "";

  // ❌ EMPTY CHECK
  if(!day || !start || !end){
    errorEl.style.display = "block";
    errorEl.textContent = "Please fill all schedule fields";

    if(!day) daySelect.style.border = "1px solid red";
    if(!start) startInput.style.border = "1px solid red";
    if(!end) endInput.style.border = "1px solid red";

    return;
  }

  // ❌ DUPLICATE CHECK
  const newSchedule = `${day}  ${formatTime(start)} - ${formatTime(end)}`;

  const alreadyExists = editSchedules.some(s => s.startsWith(day + " "));

  if (alreadyExists) {
    errorEl.style.display = "block";
    errorEl.textContent = day + " is already added";

    daySelect.style.border = "1px solid red";

    setTimeout(() => {
      errorEl.style.display = "none";
    }, 2000);

    return;
  }

  // ✅ ADD SCHEDULE
  const schedule = `${day} ${formatTime(start)} - ${formatTime(end)}`;
  editSchedules.push(schedule);

  renderEditSchedules();
  updateEditDayOptions(); // 🔥 IMPORTANT

  // ✅ RESET INPUTS (THIS FIXES YOUR CLOCK ISSUE TOO)
  daySelect.value = "";
  startInput.value = "";
  endInput.value = "";
}
function renderEditSchedules(){
  const list = document.getElementById("editScheduleList");
  list.innerHTML = "";

  editSchedules.forEach((sched, index) => {

    // split "Monday 9:00AM - 5:00PM"
    const firstSpace = sched.indexOf(" ");
    const day = sched.substring(0, firstSpace);
    const time = sched.substring(firstSpace + 1);

    const div = document.createElement("div");
    div.className = "schedule-item";

    div.innerHTML = `
      <div class="schedule-row-inline">
        <span class="icon">📅</span>
        <span class="schedule-day">${day}</span>

        <span class="divider">•</span>

        <span class="icon">⏰</span>
        <span class="schedule-time">${time}</span>
      </div>

      <button onclick="removeEditSchedule(${index})">✖</button>
    `;

    list.appendChild(div);
  });
}

function removeEditSchedule(index){
  editSchedules.splice(index, 1);
  renderEditSchedules();
  updateEditDayOptions();
}

//LOGOUT
document.getElementById("logoutBtn").addEventListener("click", function () {
  // optional: clear session/login data
  localStorage.clear();
  sessionStorage.clear();

  // redirect to landing page
  window.location.href = "landing.html"; // 🔥 change if needed
});
/* =========================
   CLOSE MODALS
========================= */

function closePatientModal(){
  document.getElementById("patientModal").style.display = "none";
}

function closeDentistModal(){
  document.getElementById("dentistModal").style.display = "none";
}

document.addEventListener("click", function(e){
  document.querySelectorAll(".modal").forEach(modal => {

    // close only if clicking OUTSIDE content
    if(e.target === modal){
      modal.style.display = "none";
    }

  });
});