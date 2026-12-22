function JsUpdate() {
  document.getElementById("JsUpdate").innerHTML = "Updatendwjad";
}

JsUpdate();

// Force Fullscreen

function ForceFullScreen() {
  /* If fullscreen mode is available, show the element in fullscreen */
  if (document.fullscreenEnabled) {
    /* Show the element in fullscreen */
    elem.requestFullscreen();
  }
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
  const IdNum = `Gamepad connected id = ${GpId.index}: ${GpId.id}`;
  document.getElementById("GamePadId").innerHTML = IdNum;
}

// GamePad Button

let Controller = navigator.getGamepads()[0];

if (Controller.buttons[12].pressed) {
  document.getElementById("Forward").setAttribute("id", "ForwardPressed");
}