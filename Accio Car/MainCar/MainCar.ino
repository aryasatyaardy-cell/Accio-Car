// So this project made the ESP32 CAM into an AP

#include <WiFi.h>
#include <WebServer.h>

const int buzzer = 12;

const char* SSID     = "FuturistikBaratArya";
const char* Password = "H4f1dzGen";

WebServer server(80);

void setup() {
  Serial.begin(115200);
  
  WiFi.softAP(SSID, Password);

  Serial.println(WiFi.softAPIP());

  server.on("/", HTTP_GET, []() {

        server.send(200, "text/plain", "Hello from ESP32!");

  });

  pinMode(buzzer, OUTPUT);
  digitalWrite(buzzer, LOW);

  server.begin(); //begin server
}

void loop() {
  server.handleClient(); //listen to incoming "/HTTP"
}



//////////////////////////////////////////////////////////////////////////////////////////

