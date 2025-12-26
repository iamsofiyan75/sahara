function getRecords() {
  return JSON.parse(localStorage.getItem("records")) || [];
}

function setRecords(records) {
  localStorage.setItem("records", JSON.stringify(records));
}

function saveRecord() {
  const company = companyInput().value.trim();
  const model = modelInput().value.trim();
  const imei = imeiInput().value.trim();
  const aadhaar = aadhaarInput().value.trim();
  const name = nameInput().value.trim();
  const photoFile = document.getElementById("photo").files[0];

  if (!company || !model || !imei) {
    alert("Company, Model and IMEI are required");
    return;
  }

  if (photoFile) {
    const reader = new FileReader();
    reader.onload = () => saveData(reader.result);
    reader.readAsDataURL(photoFile);
  } else {
    saveData("");
  }

  function saveData(photo) {
    const records = getRecords();
    records.push({ company, model, imei, aadhaar, name, photo });
    setRecords(records);
    clearInputs();
    loadTable();
  }
}

function loadTable(data = getRecords()) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">No records</td></tr>`;
    return;
  }

  data.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td>${r.photo ? `<img src="${r.photo}">` : ""}</td>
        <td>${r.company}</td>
        <td>${r.model}</td>
        <td>${r.imei}</td>
        <td>${r.aadhaar}</td>
        <td>${r.name}</td>
      </tr>
    `;
  });
}

function searchRecord() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return loadTable();

  const records = getRecords();
  const result = records.filter(r =>
    r.model.toLowerCase().includes(q) ||
    r.imei.includes(q) ||
    r.name.toLowerCase().includes(q)
  );
  loadTable(result);
}

function exportToExcel() {
  const records = getRecords();
  if (records.length === 0) {
    alert("No data to export");
    return;
  }

  const data = records.map(r => ({
    Company: r.company,
    Model: r.model,
    IMEI: r.imei,
    Aadhaar: r.aadhaar,
    Name: r.name
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Customers");
  XLSX.writeFile(wb, "mobile_shop_data.xlsx");
}

function clearInputs() {
  companyInput().value = "";
  modelInput().value = "";
  imeiInput().value = "";
  aadhaarInput().value = "";
  nameInput().value = "";
  document.getElementById("photo").value = "";
}

function companyInput() { return document.getElementById("company"); }
function modelInput() { return document.getElementById("model"); }
function imeiInput() { return document.getElementById("imei"); }
function aadhaarInput() { return document.getElementById("aadhaar"); }
function nameInput() { return document.getElementById("name"); }

document.addEventListener("DOMContentLoaded", loadTable);
