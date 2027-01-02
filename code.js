function JsUpdate() {
  document.getElementById("JsUpdate").innerHTML = "done";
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
  document.getElementById("RetroidIndicator").innerHTML = "Retroid";

  document.getElementById("RetroidOff").setAttribute("id", "RetroidOn");
}

function GamePadIdentification() {
  const GpId = navigator.getGamepads()[0];
  const IdNum = `${GpId.id}`;
  document.getElementById("GamePadId").innerHTML = IdNum;
}


// Left Side Pressed

// Forward
const ForwardLeftButton = document.getElementById("ArrowsForwardLeft");

ForwardLeftButton.addEventListener("pointerdown", () => {
  ForwardLeftButtonPressed();
});

function ForwardLeftButtonPressed() {
  document.getElementById("ForwardLeft").setAttribute("id", "ForwardLeftPressed");
}

// Left
const LeftLeftButton = document.getElementById("ArrowsLeftLeft");

LeftLeftButton.addEventListener("pointerdown", () => {
  LeftLeftButtonPressed();
});

function LeftLeftButtonPressed() {
  document.getElementById("LeftLeft").setAttribute("id", "LeftLeftPressed")
}

// Right
const RightLeftButton = document.getElementById("ArrowsRightLeft");

RightLeftButton.addEventListener("pointerdown", () => {
  RightLeftButtonPressed();
});

function RightLeftButtonPressed() {
  document.getElementById("RightLeft").setAttribute("id", "RightLeftPressed")
}

// Backward
const BackwardLeftButton = document.getElementById("ArrowsBackwardLeft");

BackwardLeftButton.addEventListener("pointerdown", () => {
  BackwardLeftButtonPressed();
});

function BackwardLeftButtonPressed() {
  document.getElementById("BackwardLeft").setAttribute("id", "BackwardLeftPressed")
}




// Left Side Released

// Forward
ForwardLeftButton.addEventListener("pointerup", () => {
  ForwardButtonReleased();
});

function ForwardButtonReleased() {
  document.getElementById("ForwardLeftPressed").setAttribute("id", "ForwardLeft");
}

// Left

LeftLeftButton.addEventListener("pointerup", () => {
  LeftLeftButtonReleased();
});

function LeftLeftButtonReleased() {
  document.getElementById("LeftLeftPressed").setAttribute("id", "LeftLeft")
}

// Right
RightLeftButton.addEventListener("pointerup", () => {
  RightLeftButtonReleased();
});

function RightLeftButtonReleased() {
  document.getElementById("RightLeftPressed").setAttribute("id", "RightLeft")
}

// Bottom
BackwardLeftButton.addEventListener("pointerup", () => {
  BackwardLeftButtonReleased();
});

function BackwardLeftButtonReleased() {
  document.getElementById("BackwardLeftPressed").setAttribute("id", "BackwardLeft")
}




// Right Side Pressed
const ForwardRightButton = document.getElementById("ArrowsForwardRight");
const LeftRightButton = document.getElementById("ArrowsLeftRight");
const RightRightButton = document.getElementById("ArrowsRightRight");
const BackwardRightButton = document.getElementById("ArrowsBackwardRight");

// Forward
ForwardRightButton.addEventListener("pointerdown", () => {
  ForwardRightButtonPressed();
});

function ForwardRightButtonPressed() {
  document.getElementById("ForwardRight").setAttribute("id", "ForwardRightPressed");
}

// Left
LeftRightButton.addEventListener("pointerdown", () => {
  LeftRightButtonPressed();
});

function LeftRightButtonPressed() {
  document.getElementById("LeftRight").setAttribute("id", "LeftRightPressed")
}

// Right
RightRightButton.addEventListener("pointerdown", () => {
  RightRightButtonPressed();
});

function RightRightButtonPressed() {
  document.getElementById("RightRight").setAttribute("id", "RightRightPressed")
}

// Backward
BackwardRightButton.addEventListener("pointerdown", () => {
  BackwardRightButtonPressed();
});

function BackwardRightButtonPressed() {
  document.getElementById("BackwardRight").setAttribute("id", "BackwardRightPressed")
}




// Left Side Released

// Forward
ForwardRightButton.addEventListener("pointerup", () => {
  ForwardRightButtonReleased();
});

function ForwardRightButtonReleased() {
  document.getElementById("ForwardRightPressed").setAttribute("id", "ForwardRight");
}

// Left

LeftRightButton.addEventListener("pointerup", () => {
  LeftRightButtonReleased();
});

function LeftRightButtonReleased() {
  document.getElementById("LeftRightPressed").setAttribute("id", "LeftRight")
}

// Right
RightRightButton.addEventListener("pointerup", () => {
  RightRightButtonReleased();
});

function RightRightButtonReleased() {
  document.getElementById("RightRightPressed").setAttribute("id", "RightRight")
}

// Bottom
BackwardRightButton.addEventListener("pointerup", () => {
  BackwardRightButtonReleased();
});

function BackwardRightButtonReleased() {
  document.getElementById("BackwardRightPressed").setAttribute("id", "BackwardRight")
}





// GAMEPAD API BUTTONSS

function GamePadAnalogLeft() {
  const GpId = navigator.getGamepads()[0];

  if (GpId.buttons[0].value > 0) {
      document.getElementById("RetroidOn").setAttribute("id", "RetroidOff");
  }
}