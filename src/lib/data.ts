import type { Project, Sensor } from '@/lib/types';

// Simple sensors first, as requested.
export const SENSORS: Sensor[] = [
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
    id: 'dht11',
    name: 'DHT11 Sensor',
    description: 'Measures temperature and humidity.',
    icon: 'Thermometer',
  },
  // More sensors
  {
    id: 'ultrasonic-sensor',
    name: 'Ultrasonic Sensor',
    description: 'Measures distance using ultrasonic waves.',
    icon: 'Waves',
  },
  {
    id: 'ir-sensor',
    name: 'IR Receiver',
    description: 'Infrared sensor for detecting remote signals.',
    icon: 'RadioTower',
  },
  {
    id: 'pir-sensor',
    name: 'PIR Motion Sensor',
    description: 'Detects motion from living beings.',
    icon: 'Move',
  },
  {
    id: 'ldr',
    name: 'LDR (Photoresistor)',
    description: 'Senses the level of ambient light.',
    icon: 'Sun',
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
    id: 'laser-emitter',
    name: 'Laser Emitter',
    description: 'Emits a focused beam of light.',
    icon: 'Target',
  },
  {
    id: 'ir-led',
    name: 'IR Emitter',
    description: 'Emits infrared light, invisible to the human eye.',
    icon: 'Radio',
  }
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
    components: ['arduino-uno', 'ultrasonic-sensor'],
    image: 'project-obstacle-robot',
    schematic: 'schematic-obstacle-robot',
    code: `
#include <Servo.h>

#define trigPin 13
#define echoPin 12

// Motor pins
#define ENA 5
#define IN1 6
#define IN2 7
#define ENB 10
#define IN3 8
#define IN4 9


void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ENA, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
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
    // Obstacle ahead, stop and turn
    goBackward();
    delay(200);
    turnRight();
    delay(300);
  } else {
    // No obstacle, move forward
    goForward();
  }
}

void goForward() {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);
  digitalWrite(IN4, LOW);
  analogWrite(ENA, 200);
  analogWrite(ENB, 200);
}

void goBackward() {
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  analogWrite(ENA, 200);
  analogWrite(ENB, 200);
}

void turnRight() {
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);
  digitalWrite(IN4, HIGH);
  analogWrite(ENA, 200);
  analogWrite(ENB, 200);
}
    `,
    instructions: [
      'Assemble the robot chassis with motors and wheels.',
      'Mount the Arduino, motor driver, and ultrasonic sensor.',
      'Connect the ultrasonic sensor to pins 12 and 13.',
      'Wire the motor driver to the Arduino pins 5-10 and to the motors.',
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
  {
    id: 'proj-4',
    slug: 'tv-remote-jammer',
    title: 'TV Remote Jammer',
    description: 'A fun (and slightly mischievous) project to create a device that jams most common TV remote control signals.',
    difficulty: 'Advanced',
    components: ['arduino-uno', 'ir-led', 'ir-sensor'],
    image: 'project-remote-jammer',
    schematic: 'schematic-remote-jammer',
    code: `
/*
 * This code is for educational purposes only.
 * Jamming signals may be illegal in your country.
 */
void setup() {
  pinMode(3, OUTPUT); // IR Emitter is connected to pin 3
}

void loop() {
  // Transmit a common IR frequency to jam signals
  // 38kHz is a very common frequency for IR remotes
  for (int i = 0; i < 500; i++) {
    digitalWrite(3, HIGH);
    delayMicroseconds(13);
    digitalWrite(3, LOW);
    delayMicroseconds(13);
  }
  delay(50); // Small delay between bursts
}
    `,
    instructions: [
      'Connect an IR Emitter (IR LED) to pin 3 of your Arduino.',
      'Optionally, connect an IR Receiver to another pin to analyze remote signals.',
      'Upload the code to the Arduino.',
      'Point the IR Emitter towards a TV and power on the Arduino.',
      'Try using a TV remote. It should not work while the jammer is active.',
    ]
  },
  {
    id: 'proj-5',
    slug: 'social-distancing-detector',
    title: 'Social Distancing Detector',
    description: 'A wearable device that buzzes when someone gets too close, helping to maintain social distance.',
    difficulty: 'Beginner',
    components: ['arduino-uno', 'ultrasonic-sensor', 'buzzer'],
    image: 'project-social-distancing',
    schematic: 'schematic-social-distancing',
    code: `
#define trigPin 9
#define echoPin 10
#define buzzerPin 11

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  long duration, distance;
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  duration = pulseIn(echoPin, HIGH);
  distance = duration * 0.034 / 2; // Speed of sound wave divided by 2

  Serial.print("Distance: ");
  Serial.println(distance);

  // If distance is less than 100cm (1 meter)
  if (distance < 100) {
    tone(buzzerPin, 1000); // Send 1KHz sound signal...
    delay(200);
    noTone(buzzerPin);     // Stop sound...
  } else {
    noTone(buzzerPin);
  }
  delay(100);
}
    `,
    instructions: [
      'Connect the ultrasonic sensor TRIG pin to Arduino pin 9 and ECHO to pin 10.',
      'Connect the buzzer to Arduino pin 11.',
      'Power the components using the 5V and GND pins on the Arduino.',
      'Upload the code to your Arduino.',
      'Wear or carry the device. It will buzz if an object comes within 1 meter.',
    ]
  },
  {
    id: 'proj-6',
    slug: 'laser-security-system',
    title: 'Laser "Tripwire" Security System',
    description: 'Create a simple alarm system using a laser beam. When the beam is broken, an alarm sounds.',
    difficulty: 'Intermediate',
    components: ['arduino-uno', 'laser-emitter', 'ldr', 'buzzer'],
    image: 'project-laser-security',
    schematic: 'schematic-laser-security',
    code: `
int laserPin = 8;
int ldrPin = A0;
int buzzerPin = 9;
int ldrValue = 0;
int threshold = 300; // Adjust this based on your ambient light

void setup() {
  pinMode(laserPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(laserPin, HIGH); // Turn the laser on
  ldrValue = analogRead(ldrPin);
  Serial.println(ldrValue);

  if (ldrValue < threshold) {
    // Laser beam is broken
    tone(buzzerPin, 1500, 500); // Beep
  } else {
    noTone(buzzerPin);
  }
  delay(100);
}
    `,
    instructions: [
      'Connect the laser emitter to pin 8.',
      'Create a voltage divider with the LDR and a 10k Ohm resistor. Connect the middle point to analog pin A0.',
      'Connect the buzzer to pin 9.',
      'Upload the code and open the Serial Monitor to determine your light threshold.',
      'Adjust the `threshold` variable in the code.',
      'Align the laser to shine directly onto the LDR. When the beam is broken, the alarm will sound.',
    ]
  },
  {
    id: 'proj-7',
    slug: 'smart-trash-can',
    title: 'Smart Trash Can',
    description: 'Build a trash can that opens its lid automatically when you approach it.',
    difficulty: 'Intermediate',
    components: ['arduino-uno', 'ultrasonic-sensor', 'servo-motor'],
    image: 'project-smart-trash',
    schematic: 'schematic-smart-trash',
    code: `
#include <Servo.h>

#define trigPin 9
#define echoPin 10
#define servoPin 11

Servo myServo;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  myServo.attach(servoPin);
  myServo.write(0); // Close lid initially
}

void loop() {
  long duration, distance;
  digitalWrite(trigPin, LOW);
  delayMicroseconds(5);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  duration = pulseIn(echoPin, HIGH);
  distance = (duration / 2) / 29.1;

  if (distance < 30) { // If object is within 30cm
    myServo.write(90); // Open lid
    delay(3000);       // Wait 3 seconds
    myServo.write(0);  // Close lid
    delay(1000);       // Wait a second before next check
  }
  delay(50);
}
    `,
    instructions: [
      'Mount the ultrasonic sensor on the front of the trash can lid.',
      'Attach the servo motor to the hinge of the trash can lid so it can open and close it.',
      'Connect the ultrasonic sensor to pins 9 and 10.',
      'Connect the servo motor signal wire to pin 11.',
      'Power the servo and sensor from the Arduino.',
      'Upload the code. The lid will now open when you wave your hand in front of it.',
    ]
  }
];
