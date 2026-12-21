const Input = document.getElementById("Input");

Input.addEventListener("keydown", function (event) {
    document.getElementById("Demo").innerHTML = "The button: " + event.key;
 });


