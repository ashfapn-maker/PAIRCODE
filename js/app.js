const districtSelect = document.getElementById("district");
const lsgSelect = document.getElementById("lsg");
const wardSelect = document.getElementById("ward");

/* Load districts */
if (districtSelect) {
  Object.keys(keralaData).forEach(d => {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = d;
    districtSelect.appendChild(opt);
  });
}

function loadLSG() {
  lsgSelect.innerHTML = '<option value="">Select Panchayat / Municipality</option>';
  wardSelect.innerHTML = '<option value="">Select Ward</option>';

  const district = districtSelect.value;
  if (!district) return;

  Object.keys(keralaData[district]).forEach(lsg => {
    const opt = document.createElement("option");
    opt.value = lsg;
    opt.textContent = lsg;
    lsgSelect.appendChild(opt);
  });
}

function loadWards() {
  wardSelect.innerHTML = '<option value="">Select Ward</option>';

  const district = districtSelect.value;
  const lsg = lsgSelect.value;
  if (!district || !lsg) return;

  keralaData[district][lsg].forEach(w => {
    const opt = document.createElement("option");
    opt.value = w;
    opt.textContent = w;
    wardSelect.appendChild(opt);
  });
}

function startCollection() {
  if (!districtSelect.value || !lsgSelect.value || !wardSelect.value) {
    alert("Please select District, Local Body, and Ward");
    return;
  }

  alert("Collection Started");
  window.location = "dashboard.html";
}
