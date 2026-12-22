const Input = document.getElementById("Input");

Input.addEventListener("keydown", function (event) {
  document.getElementById("Demo").innerHTML = "The button: " + event.key;
});


window.addEventListener("gamepadconnected", (e) => {
  document.getElementById("RetroidConnected").innerHTML = "Retroid is connected";

  document.getElementById("RetroidIndicator").innerHTML = "Connected";
  document.getElementById("RetroidOff").setAttribute("id", "RetroidOn")

  console.log(
    "Gamepad connected at index %d: %s. %d buttons, %d axes.",
    e.gamepad.index,
    e.gamepad.id,
    e.gamepad.buttons.length,
    e.gamepad.axes.length,
  );
});