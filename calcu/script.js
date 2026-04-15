let display = document.getElementById("display");

/* 🔥 Load saved data */
window.onload = function () {
  let savedData = localStorage.getItem("calcData");
  if (savedData) {
    display.value = savedData;
  }
};

function append(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
  saveData();
}

function clearDisplay() {
  display.value = "0";
  localStorage.removeItem("calcData");
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
  if (display.value === "") {
    display.value = "0";
  }
  saveData();
}

function calculate() {
  try {
    display.value = eval(display.value);
    saveData();
  } catch {
    display.value = "Error";
  }
}

/* 🔥 Save function */
function saveData() {
  localStorage.setItem("calcData", display.value);
}