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
  // Hard
  {
    id: 'ir-sensor',
    name: 'IR Receiver',
    description: 'Infrared sensor for detecting remote signals.',
    icon: 'RadioTower',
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

export const EASY_COMPONENTS: Sensor[] = ALL_COMPONENTS.slice(0, 4);
export const MEDIUM_COMPONENTS: Sensor[] = ALL_COMPONENTS.slice(4, 9);
export const HARD_COMPONENTS: Sensor[] = ALL_COMPONENTS.slice(9, 12);
