import type { Project, Sensor } from '@/lib/types';

export const SENSORS: Sensor[] = [
  {
    id: 'arduino-uno',
    name: 'Arduino Uno',
    description: 'A popular microcontroller board for beginners and experts.',
    icon: 'Cpu',
  },
  {
    id: 'ir-sensor',
    name: 'IR Sensor',
    description: 'Infrared sensor for detecting obstacles or remote signals.',
    icon: 'RadioTower',
  },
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
    id: 'lcd-display',
    name: '16x2 LCD Display',
    description: 'Displays text and characters.',
    icon: 'Monitor',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    slug: 'automated-plant-watering-system',
    title: 'Automated Plant Watering System',
    description: 'Build a system that automatically waters your plants when the soil is dry. A great beginner project to learn about sensors and actuators.',
    difficulty: 'Beginner',
    components: ['arduino-uno', 'dht11'],
    image: 'project-plant-watering',
    schematic: 'schematic-plant-watering',
    code: `
#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);
int pumpPin = 8;

void setup() {
  Serial.begin(9600);
  dht.begin();
  pinMode(pumpPin, OUTPUT);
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

  if (h < 60) {
    digitalWrite(pumpPin, HIGH);
    delay(1000);
    digitalWrite(pumpPin, LOW);
  }
}
    `,
    instructions: [
      'Connect the DHT11 sensor to the Arduino: VCC to 5V, GND to GND, and Data to pin 2.',
      'Connect the water pump relay to pin 8.',
      'Upload the provided code to your Arduino Uno.',
      'Place the sensor near your plant.',
      'Power on the system. It will now water the plant if humidity is low.',
    ],
  },
  {
    id: 'proj-2',
    slug: 'obstacle-avoiding-robot',
    title: 'Obstacle Avoiding Robot',
    description: 'Create a small robot that can navigate a room and avoid running into walls or objects.',
    difficulty: 'Intermediate',
    components: ['arduino-uno', 'ultrasonic-sensor', 'ir-sensor'],
    image: 'project-obstacle-robot',
    schematic: 'schematic-obstacle-robot',
    code: `
#include <Servo.h>

#define trigPin 13
#define echoPin 12
#define leftIR 4
#define rightIR 5

Servo servo;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(leftIR, INPUT);
  pinMode(rightIR, INPUT);
}

void loop() {
  long duration, distance;
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  duration = pulseIn(echoPin, HIGH);
  distance = (duration/2) / 29.1;
  
  if (distance < 20) {
    // Obstacle ahead, stop and look for a clear path
  } else {
    // No obstacle, move forward
  }
}
    `,
    instructions: [
      'Assemble the robot chassis with motors and wheels.',
      'Mount the Arduino, motor driver, and sensors.',
      'Connect the ultrasonic sensor to pins 12 and 13.',
      'Connect the IR sensors for edge detection.',
      'Wire the motor driver to the Arduino and the motors.',
      'Upload the code and watch your robot go!',
    ],
  },
  {
    id: 'proj-3',
    slug: 'home-weather-station',
    title: 'Home Weather Station',
    description: 'Build a device that displays the current temperature and humidity on an LCD screen.',
    difficulty: 'Intermediate',
    components: ['arduino-uno', 'dht11', 'lcd-display'],
    image: 'project-weather-station',
    schematic: 'schematic-weather-station',
    code: `
#include <LiquidCrystal.h>
#include <DHT.h>

#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  dht.begin();
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (isnan(h) || isnan(t)) {
    lcd.setCursor(0,0);
    lcd.print("Sensor Error");
    return;
  }

  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(t);
  lcd.print((char)223);
  lcd.print("C");

  lcd.setCursor(0, 1);
  lcd.print("Humidity: ");
  lcd.print(h);
  lcd.print("%");
}
    `,
    instructions: [
      'Connect the LCD display to the Arduino as per the LiquidCrystal library documentation.',
      'Connect the DHT11 sensor to pin 2.',
      'Power the components from the Arduino 5V and GND pins.',
      'Upload the code.',
      'Your weather station will now display live data.',
    ],
  },
];
