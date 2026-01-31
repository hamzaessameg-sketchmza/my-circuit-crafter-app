import type { Sensor } from '@/lib/types';

export const ALL_COMPONENTS: Sensor[] = [
  // Easy
  {
    id: 'arduino-uno',
    name: 'Arduino Uno',
    description: 'A popular microcontroller board for beginners and experts.',
    icon: 'Cpu',
  },
  {
    id: 'led',
    name: 'LED',
    description: 'A simple light-emitting diode.',
    icon: 'Lightbulb',
  },
  {
    id: 'buzzer',
    name: 'Buzzer',
    description: 'Produces audible tones.',
    icon: 'Bell',
  },
  {
    id: 'ldr',
    name: 'LDR (Photoresistor)',
    description: 'Senses the level of ambient light.',
    icon: 'Sun',
  },
  {
    id: 'potentiometer',
    name: 'Potentiometer',
    description: 'A variable resistor to control input levels.',
    icon: 'SlidersHorizontal',
  },
  // Medium
  {
    id: 'dht11',
    name: 'DHT11 Sensor',
    description: 'Measures temperature and humidity.',
    icon: 'Thermometer',
  },
  {
    id: 'ultrasonic-sensor',
    name: 'Ultrasonic Sensor',
    description: 'Measures distance using ultrasonic waves.',
    icon: 'Waves',
  },
  {
    id: 'pir-sensor',
    name: 'PIR Motion Sensor',
    description: 'Detects motion from living beings.',
    icon: 'Move',
  },
  {
    id: 'servo-motor',
    name: 'Servo Motor',
    description: 'A motor for precise positional control.',
    icon: 'Cog',
  },
  {
    id: 'lcd-display',
    name: '16x2 LCD Display',
    description: 'Displays text and characters.',
    icon: 'Monitor',
  },
  {
    id: 'joystick-module',
    name: 'Joystick Module',
    description: 'A 2-axis joystick with a push button.',
    icon: 'Gamepad2',
  },
  {
    id: 'rfid-reader',
    name: 'RFID Reader (MFRC522)',
    description: 'Reads RFID cards and tags.',
    icon: 'CreditCard',
  },
  {
    id: 'relay-module',
    name: 'Relay Module',
    description: 'An electrically operated switch to control high-power devices.',
    icon: 'Power',
  },
  // Hard
  {
    id: 'ir-sensor',
    name: 'IR Receiver',
    description: 'Infrared sensor for detecting remote signals.',
    icon: 'RadioTower',
  },
  {
    id: 'esp8266',
    name: 'ESP8266 Wi-Fi Module',
    description: 'A low-cost Wi-Fi microchip with a full TCP/IP stack.',
    icon: 'Wifi',
  },
  {
    id: 'mq2-gas-sensor',
    name: 'Gas Sensor (MQ-2)',
    description: 'Detects smoke, LPG, and other combustible gases.',
    icon: 'Wind',
  },
  {
    id: 'gps-module',
    name: 'GPS Module (NEO-6M)',
    description: 'Provides geolocation data from satellites.',
    icon: 'MapPin',
  },
];

export const EASY_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['arduino-uno', 'led', 'buzzer', 'ldr', 'potentiometer'].includes(c.id));
export const MEDIUM_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['dht11', 'ultrasonic-sensor', 'pir-sensor', 'servo-motor', 'lcd-display', 'joystick-module', 'rfid-reader', 'relay-module'].includes(c.id));
export const HARD_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['ir-sensor', 'esp8266', 'mq2-gas-sensor', 'gps-module'].includes(c.id));

export const SENSORS: Sensor[] = ALL_COMPONENTS;

export const PROJECTS = [
    {
        id: "proj-1",
        slug: "automated-plant-watering-system",
        title: "Automated Plant Watering System",
        description: "Build a system that automatically waters your plants when the soil is dry. A great beginner project to learn about sensors and actuators.",
        difficulty: "Beginner",
        components: ["arduino-uno", "relay-module", "dht11"],
        image: "project-plant-watering",
        schematic: "schematic-plant-watering",
        code: `
#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);
int pumpPin = 8; // Connected to Relay IN

void setup() {
  Serial.begin(9600);
  dht.begin();
  pinMode(pumpPin, OUTPUT);
  digitalWrite(pumpPin, HIGH); // Turn off relay initially
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (isnan(h) || isnan(t)) {
    Serial.println("Failed to read from DHT sensor!");
    return;
  }
  
  Serial.print("Humidity: ");
  Serial.print(h);
  Serial.println(" %");

  // This is a proxy for soil moisture. A real soil moisture sensor would be better.
  if (h < 60) { 
    Serial.println("Humidity low, turning pump ON");
    digitalWrite(pumpPin, LOW); // Turn on relay
    delay(1000); // Run pump for 1 second
    digitalWrite(pumpPin, HIGH); // Turn off relay
  }
}`,
        instructions: [
            "Connect the DHT11 sensor to the Arduino: VCC to 5V, GND to GND, and Data to pin 2.",
            "Connect the Relay Module: VCC to 5V, GND to GND, and IN to pin 8 of the Arduino.",
            "Connect a small water pump to the Normally Open (NO) and Common (COM) terminals of the relay.",
            "Provide a separate power supply to the water pump.",
            "Upload the provided code to your Arduino Uno.",
            "Place the sensor near your plant. Power on the system. It will now water the plant if humidity is low."
        ]
    },
    {
        id: "proj-2",
        slug: "home-weather-station",
        title: "Home Weather Station",
        description: "Build a device that displays the current temperature and humidity on an LCD screen.",
        difficulty: "Intermediate",
        components: ["arduino-uno", "dht11", "lcd-display"],
        image: "project-weather-station",
        schematic: "schematic-weather-station",
        code: `
#include <LiquidCrystal.h>
#include <DHT.h>

#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

// Initialize the library with the numbers of the interface pins
LiquidCrystal lcd(7, 8, 9, 10, 11, 12);

void setup() {
  lcd.begin(16, 2);
  dht.begin();
  lcd.print("Weather Station");
  delay(1000);
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (isnan(h) || isnan(t)) {
    lcd.clear();
    lcd.setCursor(0,0);
    lcd.print("Sensor Error");
    return;
  }

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(t);
  lcd.print((char)223); // Degree symbol
  lcd.print("C");

  lcd.setCursor(0, 1);
  lcd.print("Humidity: ");
  lcd.print(h);
  lcd.print("%");
}`,
        instructions: [
            "Connect the LCD display to the Arduino. Follow a standard wiring diagram for the HD44780 driver (pins RS, E, D4, D5, D6, D7).",
            "Connect a 10k potentiometer to the LCD's Vo pin for contrast adjustment.",
            "Connect the DHT11 sensor to pin 2, 5V, and GND.",
            "Power the components from the Arduino 5V and GND pins.",
            "Upload the code.",
            "Your weather station will now display live data."
        ]
    },
    {
        id: "proj-3",
        slug: "obstacle-avoiding-robot",
        title: "Obstacle Avoiding Robot",
        description: "Create a small robot that can navigate a room and avoid running into walls or objects.",
        difficulty: "Intermediate",
        components: ["arduino-uno", "ultrasonic-sensor", "servo-motor"],
        image: "project-obstacle-robot",
        schematic: "schematic-obstacle-robot",
        code: `
#include <Servo.h> 

#define trigPin 10
#define echoPin 11
#define servoPin 9

Servo servo;  

void setup() { 
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  servo.attach(servoPin);
  // Add motor control pin setups here
} 

long getDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return duration / 29 / 2; // Convert to cm
}

void loop() {
  servo.write(90); // Look forward
  delay(500);
  long distance = getDistance();
  
  if (distance < 20) { // Obstacle detected
    // Stop motors
    Serial.println("Obstacle ahead!");
    // Look right
    servo.write(0);
    delay(500);
    long rightDistance = getDistance();
    // Look left
    servo.write(180);
    delay(1000);
    long leftDistance = getDistance();
    // Decide which way to turn
    if (rightDistance > leftDistance) {
      Serial.println("Turning right");
      // Turn robot right
    } else {
      Serial.println("Turning left");
      // Turn robot left
    }
  } else {
    Serial.println("Moving forward");
    // Move robot forward
  }
}`,
        instructions: [
            "Assemble a 2WD or 4WD robot chassis with motors and wheels.",
            "Mount the Arduino, a motor driver (like L298N), and the battery pack.",
            "Mount the servo motor on the front of the chassis.",
            "Attach the ultrasonic sensor to the servo motor.",
            "Connect ultrasonic sensor: Trig to pin 10, Echo to pin 11.",
            "Connect servo to pin 9.",
            "Wire the motor driver to the Arduino and the motors.",
            "Upload the code and watch your robot navigate its environment."
        ]
    },
    {
        id: "proj-4",
        slug: "wifi-controlled-led",
        title: "Wi-Fi Controlled LED",
        description: "Control an LED from any device on your local network using a simple web interface.",
        difficulty: "Advanced",
        components: ["esp8266", "led"],
        image: "project-wifi-led",
        schematic: "schematic-wifi-led",
        code: `
#include <ESP8266WiFi.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
int ledPin = D1; // LED connected to D1 pin of NodeMCU

WiFiServer server(80);

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  digitalWrite(ledPin, LOW);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
  
  server.begin();
  Serial.println("Server started");
  Serial.println(WiFi.localIP());
}

void loop() {
  WiFiClient client = server.available();
  if (!client) { return; }

  while(!client.available()){ delay(1); }
  
  String request = client.readStringUntil('\\r');
  client.flush();
  
  if (request.indexOf("/LED=ON") != -1)  {
    digitalWrite(ledPin, HIGH);
  }
  if (request.indexOf("/LED=OFF") != -1){
    digitalWrite(ledPin, LOW);
  }

  // Return a simple HTML page
  client.println("HTTP/1.1 200 OK");
  client.println("Content-Type: text/html");
  client.println("");
  client.println("<!DOCTYPE HTML>");
  client.println("<html>");
  client.println("<h1>ESP8266 Web Server</h1>");
  client.println("<a href=\\"/LED=ON\\">Turn LED ON</a>");
  client.println("<a href=\\"/LED=OFF\\">Turn LED OFF</a>");
  client.println("</html>");
  delay(1);
}`,
        instructions: [
            "Make sure you have the ESP8266 board definitions installed in your Arduino IDE.",
            "Connect an LED (with a resistor) to pin D1 of your ESP8266/NodeMCU board.",
            "Update the `ssid` and `password` variables in the code with your Wi-Fi credentials.",
            "Upload the code to your ESP8266.",
            "Open the Serial Monitor to find the IP address of your board.",
            "Open a web browser on a device connected to the same network and navigate to the IP address to control the LED."
        ]
    }
];
