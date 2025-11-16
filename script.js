
const API =
  "https://fedskillstest.coalitiontechnologies.workers.dev";
const USER = "coalition";
const PASS = "skills-test";

const sampleData = [
  {
    name: "Jessica Taylor",
    gender: "Female",
    age: 28,
    profile_picture: "https://fedskillstest.ct.digital/4.png",
    date_of_birth: "1996-08-23",
    phone_number: "(415) 555-1234",
    emergency_contact: "(415) 555-5678",
    insurance_type: "Sunrise Health Assurance",
    diagnosis_history: [
      {
        month: "Oct",
        year: 2023,
        blood_pressure: { systolic: { value: 140 }, diastolic: { value: 88 } },
        heart_rate: { value: 82 },
        respiratory_rate: { value: 20 },
        temperature: { value: 98.6 },
      },
      {
        month: "Nov",
        year: 2023,
        blood_pressure: { systolic: { value: 150 }, diastolic: { value: 90 } },
        heart_rate: { value: 80 },
        respiratory_rate: { value: 20 },
        temperature: { value: 98.6 },
      },
      {
        month: "Dec",
        year: 2023,
        blood_pressure: { systolic: { value: 155 }, diastolic: { value: 92 } },
        heart_rate: { value: 76 },
        respiratory_rate: { value: 20 },
        temperature: { value: 98.6 },
      },
    ],
    diagnostic_list: [
      {
        name: "Hypertension",
        description: "Chronic high blood pressure",
        status: "Under Observation",
      },
      {
        name: "Type 2 Diabetes",
        description: "Elevated blood sugar levels",
        status: "Cured",
      },
      {
        name: "Asthma",
        description: "Respiratory inflammation disorder",
        status: "Inactive",
      },
    ],
    lab_results: ["Blood Tests", "CT Scans", "Radiology Reports", "X-Rays"],
  },
];

async function getPatients() {
  try {
    const res = await fetch(API, {
      headers: {
        Authorization: "Basic " + btoa(USER + ":" + PASS),
      },
    });
    const data = await res.json();
    return Array.isArray(data) ? data : sampleData;
  } catch {
    return sampleData;
  }
}

function renderPatientList(patients) {
  const list = document.getElementById("patientList");
  list.innerHTML = "";
  patients.forEach((p) => {
    const div = document.createElement("div");
    div.className =
      "patient-item" + (p.name.includes("Jessica") ? " selected" : "");
    div.innerHTML = `
      <img src="${p.profile_picture}" alt="${p.name}">
      <div>
        <strong>${p.name}</strong><br>
        <small>${p.gender}, ${p.age}</small>
      </div>
    `;
    div.addEventListener("click", () => displayPatient(p));
    list.appendChild(div);
  });
}

function renderVitals(latest) {
  const vitals = document.getElementById("vitals");
  vitals.innerHTML = "";

  const items = [
    { label: "Respiratory Rate", value: latest.respiratory_rate.value },
    { label: "Temperature", value: latest.temperature.value + "°F" },
    { label: "Heart Rate", value: latest.heart_rate.value + " bpm" },
  ];

  items.forEach((v) => {
    const div = document.createElement("div");
    div.className = "vital";
    div.innerHTML = `<h4>${v.label}</h4><p>${v.value}</p>`;
    vitals.appendChild(div);
  });
}

function renderDiagnostics(patient) {
  const tbody = document.querySelector("#diagnosticTable tbody");
  tbody.innerHTML = "";
  patient.diagnostic_list.forEach((d) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${d.name}</td><td>${d.description}</td><td>${d.status}</td>`;
    tbody.appendChild(tr);
  });
}

function renderProfile(p) {
  document.getElementById("profileImg").src = p.profile_picture;
  document.getElementById("profileName").textContent = p.name;
  document.getElementById(
    "profileInfo"
  ).textContent = `${p.gender}, ${p.age} yrs`;

  document.getElementById(
    "contact"
  ).innerHTML = `<p><b>Phone:</b> ${p.phone_number}<br><b>Emergency:</b> ${p.emergency_contact}<br><b>Insurance:</b> ${p.insurance_type}</p>`;

  const labs = document.getElementById("labResults");
  labs.innerHTML = "";
  p.lab_results.forEach((item) => {
    const div = document.createElement("div");
    div.className = "lab-item";
    div.textContent = item;
    labs.appendChild(div);
  });
}

function renderChart(history) {
  const ctx = document.getElementById("bpChart");
  const labels = history.map((h) => h.month);
  const sys = history.map((h) => h.blood_pressure.systolic.value);
  const dia = history.map((h) => h.blood_pressure.diastolic.value);

  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Systolic",
          data: sys,
          borderColor: "#ef4444",
          tension: 0.3,
        },
        {
          label: "Diastolic",
          data: dia,
          borderColor: "#3b82f6",
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: false,
        },
      },
    },
  });
}

function displayPatient(p) {
  const latest = p.diagnosis_history[p.diagnosis_history.length - 1];
  renderVitals(latest);
  renderDiagnostics(p);
  renderProfile(p);
  renderChart(p.diagnosis_history);
}

(async function init() {
  const patients = await getPatients();
  renderPatientList(patients);
  displayPatient(patients.find((p) => p.name === "Jessica Taylor"));
})();
