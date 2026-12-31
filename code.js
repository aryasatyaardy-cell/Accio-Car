function JsUpdate() {
  document.getElementById("JsUpdate").innerHTML = "script.js loaded succesfully";
}

JsUpdate();

// Enlarge Cam

const EnlargeButton = document.getElementById("EnlargeSecShown");

EnlargeButton.addEventListener("click", () => {
  EnlargeSecCam();
});

function EnlargeSecCam() {
  document.getElementById("SecCamView").setAttribute("id", "SecCamViewEnlarged");
  document.getElementById("EnlargeSecShown").setAttribute("id", "EnlargeSecHidden");
  document.getElementById("ShrinkSecHidden").setAttribute("id", "ShrinkSecShown");
}

// Shrink Cam

const ShrinkButton = document.getElementById("ShrinkSecHidden");

ShrinkButton.addEventListener("click", () => {
  ShrinkCam();
});

function ShrinkCam() {
  document.getElementById("SecCamViewEnlarged").setAttribute("id", "SecCamView");
  document.getElementById("EnlargeSecHidden").setAttribute("id", "EnlargeSecShown");
  document.getElementById("ShrinkSecShown").setAttribute("id", "ShrinkSecHidden");
}

// Registring GamePad

window.addEventListener("gamepadconnected", () => {
  GamePadConnected();
  GamePadIdentification();
});


function GamePadConnected() {
  document.getElementById("RetroidIndicator").innerHTML = "Connected";

  document.getElementById("RetroidOff").setAttribute("id", "RetroidOn");
}

function GamePadIdentification() {
  const GpId = navigator.getGamepads()[0];
  const IdNum = `Gamepad connected id = ${GpId.index}:`;
  document.getElementById("GamePadId").innerHTML = IdNum;
}

// GamePad Button

let Controller = navigator.getGamepads()[0];

if (Controller.buttons[12].pressed) {
  document.getElementById("Forward").setAttribute("id", "ForwardPressed");
}