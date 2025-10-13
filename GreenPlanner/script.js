// --- 🔁 Drag & Drop Core ---
function allowDrop(ev) { ev.preventDefault(); }

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");
  const cloned = document.getElementById(data).cloneNode(true);
  cloned.removeAttribute("id");
  ev.target.appendChild(cloned);
}

// --- 1️⃣ Original Checkbox-based Plan ---
function simulatePlan() {
  const area = parseFloat(document.getElementById('area').value);
  const checkboxes = document.querySelectorAll('input[type=checkbox]:checked');
  const types = Array.from(checkboxes).map(cb => cb.value);
  const resultEl = document.getElementById('simulatorResult');

  if (!area || types.length === 0) {
    resultEl.innerText = "⚠️ Please enter area and select green elements.";
    return;
  }

  let reduction = 0;
  if (types.includes("Banana")) reduction += 0.2;
  if (types.includes("Tulsi")) reduction += 0.22;
  if (types.includes("Neem")) reduction += 0.25;
  if (types.includes("gardens")) reduction += 0.15;
  if (types.includes("rooftop")) reduction += 0.1;

  const tempDrop = (area / 100) * reduction;
  resultEl.innerText = `✅ Estimated temperature reduction: ${tempDrop.toFixed(2)}°C for ${area} m².`;
}

// --- 2️⃣ Cool Score via Drag & Drop ---
function calculateCoolScore() {
  const items = document.querySelectorAll('#dropzone .draggable');
  let score = 0;
  items.forEach(item => {
    if (item.textContent.includes("Tree")) score += 10;
    if (item.textContent.includes("Garden")) score += 8;
    if (item.textContent.includes("Rooftop")) score += 6;
  });
  document.getElementById('coolScoreResult').innerText = `🧊 Cool Score: ${score}`;
}

// --- 3️⃣ Carbon Impact Based on Input Fields ---
function calculateCarbonImpact() {
  const trees = parseInt(document.getElementById('treeInput').value);
  const roof = parseInt(document.getElementById('roofArea').value);
  let result = "";

  if (!trees && !roof) {
    result = "⚠️ Enter at least one value.";
  } else {
    const co2 = (trees * 22) + (roof * 0.1);
    const tempDrop = (trees * 0.05 + roof * 0.002).toFixed(2);
    result = `🌍 Estimated CO₂ absorbed: ${co2.toFixed(1)} kg/year. 🌡️ Temp drop: ${tempDrop}°C`;
  }

  document.getElementById('carbonResult').innerText = result;
}

// --- 4️⃣ Combined Drag + Checkbox Planner ---
function simulateCombinedPlan() {
  const checkboxes = document.querySelectorAll('input[type=checkbox]:checked');
  const selected = Array.from(checkboxes).map(cb => cb.value.toLowerCase());
  const dropItems = document.querySelectorAll('#dropzone .draggable');
  const area = parseFloat(document.getElementById('area').value);
  const resultEl = document.getElementById('combinedResult');

  if (!area || (dropItems.length === 0 && selected.length === 0)) {
    resultEl.innerText = "⚠️ Please provide area and select or drag some green elements.";
    return;
  }

  let score = 0;
  let co2 = 0;
  let reduction = 0;

  // Drag-based scoring
  dropItems.forEach(item => {
    if (item.textContent.includes("Tree")) { score += 10; co2 += 20; reduction += 0.2; }
    if (item.textContent.includes("Garden")) { score += 8; co2 += 10; reduction += 0.15; }
    if (item.textContent.includes("Rooftop")) { score += 6; co2 += 5; reduction += 0.1; }
  });

  // Checkbox scoring
  if (selected.includes("banana")) reduction += 0.2;
  if (selected.includes("tulsi")) reduction += 0.22;
  if (selected.includes("neem")) reduction += 0.25;
  if (selected.includes("garden")) reduction += 0.15;
  if (selected.includes("rooftop")) reduction += 0.1;

  co2 += selected.length * 5;

  const tempDrop = (area / 100) * reduction;

  resultEl.innerText =
    `🧊 Cool Score: ${score}\n🌡️ Temp Drop: ${tempDrop.toFixed(2)}°C\n🌍 CO₂ Absorbed: ${co2.toFixed(1)} kg/year`;
}

// --- 5️⃣ Nested Green Space Game (Tree inside Garden/Rooftop) ---
function dropMain(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");

  if (data === "garden" || data === "rooftop") {
    const zone = document.createElement("div");
    zone.classList.add("nested-zone");
    zone.setAttribute("ondragover", "allowDrop(event)");
    zone.setAttribute("ondrop", "dropTree(event)");
    zone.setAttribute("data-type", data);

    const title = document.createElement("h4");
    title.textContent = data === "garden" ? "🌼 Garden" : "🏠 Rooftop";
    zone.appendChild(title);

    document.getElementById("mainDropzone").appendChild(zone);
  }
}

function dropTree(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");

  if (data === "tree") {
    const tree = document.createElement("div");
    tree.classList.add("draggable");
    tree.textContent = "🌳";
    ev.target.appendChild(tree);
  }
}

function calculateNestedGreenScore() {
  const zones = document.querySelectorAll(".nested-zone");
  let totalTrees = 0;
  let score = 0;
  let co2 = 0;

  zones.forEach(zone => {
    const type = zone.getAttribute("data-type");
    const trees = zone.querySelectorAll(".draggable").length;

    totalTrees += trees;
    if (type === "garden") {
      score += trees * 10;
      co2 += trees * 22;
    } else if (type === "rooftop") {
      score += trees * 8;
      co2 += trees * 15;
    }
  });

  const tempDrop = (totalTrees * 0.05).toFixed(2);

  document.getElementById("nestedScoreResult").innerText =
    `🌳 Total Trees: ${totalTrees}\n🧊 Score: ${score}\n🌍 CO₂ Absorbed: ${co2} kg/year\n🌡️ Estimated Temp Drop: ${tempDrop}°C`;
}

// --- 6️⃣ Contact Form Validation ---
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // stop the form from submitting normally

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      // ✅ Mobile number validation: exactly 10 digits, only numbers
      if (!/^[0-9]{10}$/.test(phone)) {
        alert("⚠️ Please enter a valid 10-digit mobile number.");
        return;
      }

      // ✅ Check other fields
      if (!name || !email || !message) {
        alert("⚠️ Please fill in all the fields.");
        return;
      }

      // ✅ Everything OK
      alert(`✅ Thank you, ${name}!\nYour message has been received.`);

      contactForm.reset();
    });
  }
});
