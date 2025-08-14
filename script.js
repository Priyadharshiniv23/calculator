const display = document.getElementById("display");

function append(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "0";
}

function deleteLast() {
  display.value = display.value.slice(0, -1) || "0";
}

function calculate() {
  try {
    const result = Function('"use strict";return (' + display.value + ")")();
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}
