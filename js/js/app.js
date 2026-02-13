function login() {
  window.location = "select-area.html";
}

const lsgSelect = document.getElementById("lsg");
const wardSelect = document.getElementById("ward");

if (lsgSelect) {
  Object.keys(malappuramWards).forEach(lsg => {
    const opt = document.createElement("option");
    opt.value = lsg;
    opt.textContent = lsg;
    lsgSelect.appendChild(opt);
  });
}

function loadWards() {
  wardSelect.innerHTML = "";
  const selectedLSG = lsgSelect.value;
  if (!selectedLSG) return;

  malappuramWards[selectedLSG].forEach(w => {
    const opt = document.createElement("option");
    opt.textContent = w;
    wardSelect.appendChild(opt);
  });
}

function start() {
  alert("Collection Started");
  window.location = "dashboard.html";
}
