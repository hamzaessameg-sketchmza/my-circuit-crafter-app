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
  {
    id: 'push-button',
    name: 'Push Button',
    description: 'A simple switch to trigger an action.',
    icon: 'MousePointerClick',
  },
  {
    id: 'rgb-led',
    name: 'RGB LED',
    description: 'A multi-color light-emitting diode.',
    icon: 'Lightbulb',
  },
  {
    id: 'dc-motor',
    name: 'DC Motor',
    description: 'A simple motor that rotates when power is applied.',
    icon: 'Fan',
  },
  {
    id: 'tilt-switch',
    name: 'Tilt Switch',
    description: 'A switch that detects orientation or inclination.',
    icon: 'Minimize2',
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
  {
    id: 'keypad',
    name: '4x4 Keypad',
    description: 'A 16-button keypad for user input.',
    icon: 'Grid3x3',
  },
  {
    id: 'sound-sensor',
    name: 'Sound Sensor',
    description: 'Detects ambient sound levels.',
    icon: 'Mic2',
  },
  {
    id: 'flame-sensor',
    name: 'Flame Sensor',
    description: 'Detects the presence of fire or flame.',
    icon: 'Flame',
  },
  {
    id: 'rtc-module',
    name: 'RTC Module (DS3231)',
    description: 'A real-time clock to keep track of the current time.',
    icon: 'Clock',
  },
  {
    id: 'water-level-sensor',
    name: 'Water Level Sensor',
    description: 'Detects the level of water.',
    icon: 'Ruler',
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
  {
    id: 'soil-moisture-sensor',
    name: 'Soil Moisture Sensor',
    description: 'Measures the moisture content of soil.',
    icon: 'Droplets',
  },
  {
    id: 'nfc-reader',
    name: 'NFC Reader',
    description: 'Reads NFC tags and cards.',
    icon: 'Nfc',
  },
  {
    id: 'bluetooth-module',
    name: 'Bluetooth Module (HC-05)',
    description: 'Provides Bluetooth serial communication.',
    icon: 'Bluetooth',
  },
  {
    id: 'fingerprint-sensor',
    name: 'Fingerprint Sensor',
    description: 'Allows for biometric authentication.',
    icon: 'Fingerprint',
  },
  {
    id: 'camera-module',
    name: 'Camera Module (OV7670)',
    description: 'Captures images and video.',
    icon: 'Camera',
  },
];

export const EASY_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['arduino-uno', 'led', 'buzzer', 'ldr', 'potentiometer', 'push-button', 'rgb-led', 'dc-motor', 'tilt-switch'].includes(c.id));
export const MEDIUM_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['dht11', 'ultrasonic-sensor', 'pir-sensor', 'servo-motor', 'lcd-display', 'joystick-module', 'rfid-reader', 'relay-module', 'keypad', 'sound-sensor', 'flame-sensor', 'rtc-module', 'water-level-sensor'].includes(c.id));
export const HARD_COMPONENTS: Sensor[] = ALL_COMPONENTS.filter(c => ['ir-sensor', 'esp8266', 'mq2-gas-sensor', 'gps-module', 'soil-moisture-sensor', 'nfc-reader', 'bluetooth-module', 'fingerprint-sensor', 'camera-module'].includes(c.id));

export const SENSORS: Sensor[] = ALL_COMPONENTS;
