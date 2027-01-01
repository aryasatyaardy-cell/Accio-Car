function JsUpdate() {
  document.getElementById("JsUpdate").innerHTML = "script.js loaded dw dawg";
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
  const IdNum = `${GpId.id}`;
  document.getElementById("GamePadId").innerHTML = IdNum;
}

// GamePad Button

function GamePadAnalogLeft() {
  const GpId = navigator.getGamepads()[0];

  if (GpId.buttons[0].value > 0) {
    document.getElementById("ButtonPressed").innerHTML = "A";
  }
}


const ForwardButton = document.getElementById("Arrows");

ForwardButton.addEventListener("pointerdown", () => {
  ArrowButtonPressed();
});

function ArrowButtonPressed() {
  document.getElementById("Forward").setAttribute("id", "ForwardPressed");
}

ForwardButton.addEventListener("pointerup", () => {
  ArrowButtonReleased();
});

function ArrowButtonReleased() {
  document.getElementById("ForwardPressed").setAttribute("id", "Forward");
}