function convert() {
  let temp = Number(document.getElementById("tempInput").value);
  let option = document.getElementById("unit").value;
  let result = "";

  if (option === "CtoF") {
    result = (temp * 9/5) + 32;
    document.getElementById("result").textContent = result + " °F";
  } else {
    result = (temp - 32) * 5/9;
    document.getElementById("result").textContent = result.toFixed(2) + " °C";
  }
}
