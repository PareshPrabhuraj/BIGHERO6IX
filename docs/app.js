
// ============================================================
// Big Hero 6ix - Line Following ECE 5 Robot
// UC San Diego ECE 5: Making, Breaking, Hacking Stuff
// Team Big Hero 6ix - ECE 5 Lab 4 Project Documentation
// ============================================================

(function () {
  'use strict';

  // --- Toast Notification Utility ---
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-[13px] font-medium shadow-2xl backdrop-blur-xl transition-all duration-300 pointer-events-auto ${
      type === 'success'
        ? 'border-mint/40 bg-surface/90 text-mint glow-mint'
        : type === 'info'
        ? 'border-cyan/40 bg-surface/90 text-cyan glow-cyan'
        : 'border-red-400/40 bg-surface/90 text-red-400'
    }`;
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
    toast.innerHTML = `
      <span class="h-2 w-2 rounded-full ${type === 'success' ? 'bg-mint' : type === 'info' ? 'bg-cyan' : 'bg-red-400'}"></span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 350);
    }, 2800);
  }
  window.showToast = showToast;

  // --- Navbar Scroll & Spy ---
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('[data-nav-target]');
  const sections = ['overview', 'video', 'timeline', 'anatomy', 'pid', 'slides', 'code', 'poster', 'team'];

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('glass', 'border-edge/70');
      header.classList.remove('border-edge/40');
    } else {
      header.classList.remove('glass', 'border-edge/70');
      header.classList.add('border-edge/40');
    }

    const scrollPos = window.scrollY + 220;
    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = document.getElementById(sections[i]);
      if (sec && sec.offsetTop <= scrollPos) {
        navLinks.forEach((link) => {
          if (link.getAttribute('data-nav-target') === sections[i]) {
            link.setAttribute('aria-current', 'location');
            link.classList.add('bg-cyan/15', 'text-cyan', 'shadow-[inset_0_0_0_1px_rgba(0,240,255,0.3)]');
            link.classList.remove('text-mute');
          } else {
            link.removeAttribute('aria-current');
            link.classList.remove('bg-cyan/15', 'text-cyan', 'shadow-[inset_0_0_0_1px_rgba(0,240,255,0.3)]');
            link.classList.add('text-mute');
          }
        });
        break;
      }
    }
  }, { passive: true });

  const menuToggle = document.getElementById('mobile-menu-toggle');
  const sectionMenu = document.getElementById('mobile-menu');

  function setMenuOpen(isOpen) {
    sectionMenu.classList.toggle('hidden', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  menuToggle.addEventListener('click', () => {
    setMenuOpen(sectionMenu.classList.contains('hidden'));
  });

  sectionMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    setMenuOpen(false);
    if (link.hash && link.getAttribute('href').startsWith('#')) {
      document.getElementById(link.hash.slice(1)).focus({ preventScroll: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (!sectionMenu.contains(event.target) && !menuToggle.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !sectionMenu.classList.contains('hidden')) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener('keydown', (event) => {
    const control = event.target.closest('[role="button"][aria-haspopup="dialog"]');
    if (control && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      control.click();
    }
  });

  const heroPhoto = document.getElementById('hero-photo');
  const photoStage = heroPhoto.parentElement;
  const tiltEnabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  function resetPhotoTilt() {
    heroPhoto.style.removeProperty('--photo-tilt-x');
    heroPhoto.style.removeProperty('--photo-tilt-y');
  }

  photoStage.addEventListener('pointermove', (event) => {
    if (!tiltEnabled.matches || event.pointerType !== 'mouse') return;
    const { left, top, width, height } = photoStage.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    heroPhoto.style.setProperty('--photo-tilt-x', `${-y * 10}deg`);
    heroPhoto.style.setProperty('--photo-tilt-y', `${x * 10}deg`);
  });

  photoStage.addEventListener('pointerleave', resetPhotoTilt);
  tiltEnabled.addEventListener('change', resetPhotoTilt);

  // --- Subsystem Prototyping Timeline Data & Controller ---
  const timelineData = [
    {
      title: "Tuning knobs",

      body: "We tested four knobs on a breadboard. One sets the base speed. The other three adjust how the robot steers.",
      images: [
        {
          src: "images/hardware/ch1a_pots_breadboard.png",
          title: "Breadboard",
          desc: "4-potentiometer tuning deck wired to ESP32-S3 DevBoard on breadboard."
        },
        {
          src: "images/hardware/ch1a_pots_schematic.png",
          title: "Wiring diagram",
          desc: "Wiring for the four tuning knobs in the bench test."
        }
      ]
    },
    {
      title: "Line sensors",

      body: "We tested the line sensors over white paper and black tape to see how clearly they could tell the two apart.",
      images: [
        {
          src: "images/hardware/ch1b_ldr_breadboard.png",
          title: "7-Sensor Breadboard Array",
          desc: "7 photoresistors with 10k Ohm pull-down resistors wired to ESP32-S3 analog inputs."
        },
        {
          src: "images/hardware/ch1b_ldr_schematic.png",
          title: "Sensor Array Schematic",
          desc: "Wiring for the seven line sensors in the bench test."
        }
      ]
    },
    {
      title: "Motor driver",

      body: "The L298N lets the ESP32-S3 set the speed and direction of both motors. A six-AA pack supplies motor power. Hot glue holds the wires at the motor terminals so they do not pull on the tabs.",
      images: [
        {
          src: "images/hardware/ch1c_l298n_wired.png",
          title: "L298N Driver Interface",
          desc: "L298N dual full-bridge motor driver wired to ESP32-S3 DevBoard."
        },
        {
          src: "images/hardware/ch1c_tt_motors_glue.png",
          title: "TT DC Gear Motors",
          desc: "Yellow TT DC gear motors with hot glue strain relief on solder contacts."
        },
        {
          src: "images/hardware/esp32_devboard_pinout.png",
          title: "ESP32-S3 DevBoard Pinout",
          desc: "Maker Studio DevBoard back silkscreen showing IO pin mapping."
        }
      ]
    },
    {
      title: "Printed chassis",

      body: "We added a slot for the ESP32-S3 and a diagonal brace to stiffen the printed chassis.",
      images: [
        {
          src: "images/hardware/ch1d_onshape_slot.png",
          title: "ESP32 Mounting Slot CAD",
          desc: "3D CAD model displaying the custom slot designed to hold the ESP32 board securely."
        },
        {
          src: "images/hardware/ch1d_onshape_beam.png",
          title: "Chassis brace",
          desc: "The diagonal brace stiffens the printed frame."
        }
      ]
    },
    {
      title: "Assembling the robot",

      body: "We mounted the sensor bar, tuning knobs, and motor driver on the chassis. After calibrating on white paper and black tape, the firmware uses the sensor readings to steer.",
      images: [
        {
          src: "images/real_robot_hero.jpg",
          title: "Assembled Line Following Robot",
          desc: "Two-wheel drive chassis with dual DC gear motors, front ball caster, 7-sensor comb, and breadboard circuit bays."
        },
        {
          src: "images/slides/slide_2_objective.png",
          title: "Lab 4 Presentation Slides",
          desc: "ECE 5 Lab 4 presentation slides documenting our build challenges and line tracking goals."
        }
      ]
    },
    {
      title: "Line-following test",

      body: "For Challenge 3, we recorded the robot following the tape on its own.",
      images: [
        {
          src: "media/robot_line_following_poster.jpg",
          title: "Track Run Video Frame",
          desc: "Robot navigating the line course during Challenge 3 demonstration."
        },
        {
          src: "images/real_robot_hero.jpg",
          title: "Assembled Line Following Robot",
          desc: "Two-wheel drive chassis with dual DC gear motors, front ball caster, 7-sensor comb, and breadboard circuit bays."
        }
      ]
    }
  ];


  window.selectTimelineStep = function (index) {
    const data = timelineData[index];
    if (!data) return;

    document.querySelectorAll('[data-timeline-btn]').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === index));
      if (i === index) {
        btn.classList.add('border-cyan/40', 'bg-surface', 'glow-cyan');
        btn.classList.remove('border-edge', 'bg-surface/50');
        const num = btn.querySelector('.timeline-step-num');
        if (num) { num.classList.add('text-cyan'); num.classList.remove('text-mute'); }
        const chevron = btn.querySelector('.timeline-chevron');
        if (chevron) { chevron.classList.remove('opacity-0'); chevron.classList.add('opacity-100'); }
      } else {
        btn.classList.remove('border-cyan/40', 'bg-surface', 'glow-cyan');
        btn.classList.add('border-edge', 'bg-surface/50');
        const num = btn.querySelector('.timeline-step-num');
        if (num) { num.classList.remove('text-cyan'); num.classList.add('text-mute'); }
        const chevron = btn.querySelector('.timeline-chevron');
        if (chevron) { chevron.classList.add('opacity-0'); chevron.classList.remove('opacity-100'); }
      }
    });

    const panelTitle = document.getElementById('timeline-title');
    const panelBody = document.getElementById('timeline-body');
    const panelImages = document.getElementById('timeline-images');

    if (panelTitle) panelTitle.textContent = data.title;
    if (panelBody) panelBody.textContent = data.body;
    if (panelImages && data.images) {
      const colClass = data.images.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2';
      panelImages.className = `grid ${colClass} gap-5`;
      panelImages.innerHTML = data.images
        .map(
          (img) => `
          <button type="button" aria-haspopup="dialog" class="group relative overflow-hidden rounded-2xl border border-edge bg-carbon/80 text-left hover:border-cyan/40">
            <span class="relative h-48 sm:h-56 bg-[#08090D] flex items-center justify-center p-4 overflow-hidden">
              <img src="${img.src}" alt="" loading="lazy" decoding="async" class="max-h-full max-w-full object-contain">
            </span>
            <span class="block p-4 border-t border-edge/60 bg-surface/50 text-[13px] font-bold text-cream">${img.title}</span>
          </button>`
        )
        .join('');
      panelImages.querySelectorAll('button').forEach((button, i) => {
        const { src, title, desc } = data.images[i];
        button.addEventListener('click', () => window.openImageLightbox(src, title, desc));
      });
    }
  };

  const hardware = {
    esp32: {
      img: 'images/hardware/esp32_devboard_pinout.png',
      title: 'ESP32-S3',
      description: 'The board reads the light sensors and the tuning knobs. We used USB to upload the code and check the readings during bench tests.',
    },
    comb: {
      img: 'images/hardware/ch1b_ldr_breadboard.png',
      title: 'Line sensors',
      description: 'Each sensor gives a different reading on white paper and black tape. The robot compares those readings to estimate where the tape is beneath it.',
    },
    l298n: {
      img: 'images/hardware/ch1c_l298n_wired.png',
      title: 'L298N motor driver',
      description: 'The battery pack powers both motors through the driver. The driver and ESP32 share a ground.',
    },
    pots: {
      img: 'images/hardware/ch1a_pots_breadboard.png',
      title: 'Tuning knobs',
      description: 'One knob sets the base speed. The other three adjust how the robot responds when it drifts from the tape.',
    },
    frame: {
      img: 'images/hardware/ch1d_onshape_slot.png',
      title: 'Printed chassis',
      description: 'We added a slot for the ESP32 and a diagonal brace to stiffen the frame. A ball caster lets the front roll as the robot turns.',
    },
  };

  window.openBentoModal = function (cardId) {
    const item = hardware[cardId];
    if (!item) return;

    document.getElementById('bento-modal-img').src = item.img;
    document.getElementById('bento-modal-img').alt = item.title;
    document.getElementById('bento-modal-title').textContent = item.title;
    document.getElementById('bento-modal-sub').textContent = item.description;
    document.getElementById('bento-modal').showModal();
  };

  window.closeBentoModal = function () {
    document.getElementById('bento-modal').close();
  };

  // --- Universal Image Lightbox Modal ---
  window.openImageLightbox = function (src, title, caption) {
    const modal = document.getElementById('image-modal');
    if (!modal) return;
    document.getElementById('image-modal-img').src = src;
    document.getElementById('image-modal-img').alt = title || 'Hardware Photo';
    document.getElementById('image-modal-title').textContent = title || '';
    document.getElementById('image-modal-caption').textContent = caption || '';
    modal.showModal();
  };

  window.closeImageLightbox = function () {
    document.getElementById('image-modal').close();
  };

  document.querySelectorAll('.project-dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // Sketches from the linked revision, with the file headers omitted.
  const sketchRevision = "https://github.com/PareshPrabhuraj/BIGHERO6IX/blob/d0cf0c14a004f201381e71e5d30955c2a1ec08d1/";
  const sketches = [
    {
      path: 'ESP32Potentiometer_Code/ESP32Potentiometer_Code.ino',
      code: String.raw`#include <Arduino.h>

// Potentiometer pin definitions for Challenge 1A standalone bench test
const int S_pin = 4;  // Speed potentiometer - analog pin IO4
const int P_pin = 3;  // Proportional gain - analog pin IO3
const int I_pin = 2;  // Integral gain - analog pin IO2
const int D_pin = 1;  // Derivative gain - analog pin IO1

// Scaled values (0 to 100)
int Sp = 0; // Speed scaling
int kP = 0; // Proportional gain coefficient
int kI = 0; // Integral gain coefficient
int kD = 0; // Derivative gain coefficient

// Helper to read and map analog ADC value (12-bit, 0-4095) to 0-100 scale
int ReadPotentiometerHelper(int pin, int min_resolution, int max_resolution, int min_potentiometer, int max_potentiometer) {
  int raw = analogRead(pin);
  int mapped = map(raw, min_resolution, max_resolution, min_potentiometer, max_potentiometer);
  return constrain(mapped, min_potentiometer, max_potentiometer);
}

// Reads all four potentiometers and maps them to 0-100 scale
void ReadPotentiometers() {
  Sp = ReadPotentiometerHelper(S_pin, 0, 4095, 0, 100);
  kP = ReadPotentiometerHelper(P_pin, 0, 4095, 0, 100);
  kI = ReadPotentiometerHelper(I_pin, 0, 4095, 0, 100);
  kD = ReadPotentiometerHelper(D_pin, 0, 4095, 0, 100);
}

// Prints potentiometer values to the Serial Monitor
void Print() {
  Serial.print("Speed (IO4): ");
  Serial.print(Sp);
  Serial.print(" | Kp (IO3): ");
  Serial.print(kP);
  Serial.print(" | Ki (IO2): ");
  Serial.print(kI);
  Serial.print(" | Kd (IO1): ");
  Serial.println(kD);

  delay(200); // 200 ms pacing delay for readable serial monitor streaming
}

void setup() {
  // Use 115200 baud for ESP32-S3 USB CDC serial communication
  Serial.begin(115200);
}

void loop() {
  ReadPotentiometers();
  Print();
}`,
    },
    {
      path: 'ESP32Photoresistor_Code/ESP32Photoresistor_Code.ino',
      code: String.raw`#include <Arduino.h>

// Photoresistor pin assignments (ESP32-S3 ADC1 pins IO1 through IO7)
const int LDR_Pin[] = {1, 2, 3, 4, 5, 6, 7};
const int totalPhotoResistors = sizeof(LDR_Pin) / sizeof(LDR_Pin[0]);

// Buffer for storing raw analog readings
int LDR[totalPhotoResistors];

// Reads all 7 photoresistor voltage divider outputs
void ReadPhotoResistors() {
  for (int i = 0; i < totalPhotoResistors; i++) {
    LDR[i] = analogRead(LDR_Pin[i]);
    delay(2); // Short settling delay between ADC channel reads
  }
}

// Prints sensor readings to the Serial Monitor
void Print() {
  for (int i = 0; i < totalPhotoResistors; i++) {
    Serial.print(LDR[i]);
    Serial.print(" ");
  }
  Serial.println();
  delay(200); // 200 ms pacing delay for readable serial monitor streaming
}

void setup() {
  // Use 115200 baud for ESP32-S3 USB CDC serial communication
  Serial.begin(115200);
}

void loop() {
  ReadPhotoResistors();
  Print();
}`,
    },
    {
      path: 'ESP32Motor_Driver_Code/ESP32Motor_Driver_Code.ino',
      code: String.raw`#include <Arduino.h>
#include <L298NX2.h>

enum side {LEFT, RIGHT};

// Motor driver pin assignments
//                  Left Motor     Right Motor
L298NX2 DriveMotors(42, 41, 40,    37, 39, 38);
//                  ENA, IN1, IN2, ENB, IN3, IN4

// Initial test PWM speed (0 to 255)
int speed = 75;

// Commands a specified motor channel to rotate in a given direction at a given speed
void runMotorAtSpeed(side _side, int speed) {
  if (_side == LEFT) {
    DriveMotors.setSpeedA(abs(speed));
    if (speed > 0) {
      DriveMotors.forwardA();
    } else {
      DriveMotors.backwardA();
    }
  }
  if (_side == RIGHT) {
    DriveMotors.setSpeedB(abs(speed));
    if (speed > 0) {
      DriveMotors.forwardB();
    } else {
      DriveMotors.backwardB();
    }
  }
}

void setup() {
  // 1.5 second settling delay before motors spin up
  delay(1500);
}

void loop() {
  // Drive both motors forward for 3 seconds
  runMotorAtSpeed(LEFT, speed);
  runMotorAtSpeed(RIGHT, speed);
  delay(3000);

  // Drive both motors backward for 3 seconds
  runMotorAtSpeed(LEFT, -speed);
  runMotorAtSpeed(RIGHT, -speed);
  delay(3000);

  // Stop both motors for 3 seconds
  runMotorAtSpeed(LEFT, 0);
  runMotorAtSpeed(RIGHT, 0);
  delay(3000);
}`,
    },
    {
      path: 'Updated_line_code.ino',
      code: String.raw`#include <Arduino.h>
#include <L298NX2.h>

// Robot Settings
#define PRINTALLDATA        1  // 0 for track run, 1 for serial debug
#define NOMINALSPEED        45 // Base motor speed

// Motor driver pins (Left: ENA, IN1, IN2 | Right: ENB, IN3, IN4)
L298NX2 DriveMotors(42, 41, 40, 37, 39, 38);

enum side {LEFT, RIGHT};

// 7 photoresistors from left to right (IO8 to IO2)
int LDR_Pin[] = {8, 7, 6, 5, 4, 3, 2};

// Potentiometer pins
const int S_pin = 13; // Speed
const int P_pin = 12; // Proportional
const int I_pin = 11; // Integral
const int D_pin = 10; // Derivative

int led_Pins[] = {46}; // Calibration LED

// Potentiometer readings
int SpRead = 0;
int kPRead = 0;
int kIRead = 0;
int kDRead = 0;

// Calibration and sensor variables
float Mn[20];
float Mx[20];
float LDRf[20];
int LDR[20];
int rawPResistorData[20];
int totalPhotoResistors = sizeof(LDR_Pin) / sizeof(LDR_Pin[0]);
int numLEDs = sizeof(led_Pins) / sizeof(led_Pins[0]);
int MxRead;
float CriteriaForMax;
int leftHighestPR, highestPResistor, rightHighestPR;
float AveRead, WeightedAve;

// Motor control and PID variables
int M1SpeedtoMotor, M2SpeedtoMotor;
int Turn, M1P = 0, M2P = 0;
float error = 0, lasterror = 0, sumerror = 0;
float last_valid_error = 0;
float kP, kI, kD;

// Forward declarations
void Calibrate();
void CalibrateHelper(int numberOfMeasurements, boolean ifCalibratingBlack);
void setLeds(int x);
void ReadPotentiometers();
int ReadPotentiometerHelper(int pin, int min_res, int max_res, int min_val, int max_val);
void ReadPhotoResistors();
void RunMotors();
void runMotorAtSpeed(side _side, int speed);
void CalcError();
void PID_Turn();
void Print();

void setup() {
#if PRINTALLDATA
  Serial.begin(9600);
#endif

  for (int i = 0; i < numLEDs; i++) {
    pinMode(led_Pins[i], OUTPUT);
  }

  runMotorAtSpeed(LEFT, 0);
  runMotorAtSpeed(RIGHT, 0);

  Calibrate();

  ReadPotentiometers();
}

void loop() {
  ReadPotentiometers();
  ReadPhotoResistors();
  CalcError();
  PID_Turn();
  RunMotors();

#if PRINTALLDATA
  Print();
#else
  delay(5);
#endif
}

// Calibration routine
void Calibrate() {
  int numberOfMeasurements = 20;

  CalibrateHelper(numberOfMeasurements, false); // White

  setLeds(0);
  delay(2000);

  CalibrateHelper(numberOfMeasurements, true);  // Black

#if PRINTALLDATA
  Serial.print("White Vals: ");
  for (int i = 0; i < totalPhotoResistors; i++) {
    Serial.print(String(Mn[i]) + " ");
  }
  Serial.println();

  Serial.print("Black Vals: ");
  for (int i = 0; i < totalPhotoResistors; i++) {
    Serial.print(String(Mx[i]) + " ");
  }
  Serial.println();

  Serial.print("Delta Vals: ");
  for (int i = 0; i < totalPhotoResistors; i++) {
    Serial.print(String(Mx[i] - Mn[i]) + " ");
  }
  Serial.println();
#endif

  setLeds(1);
  delay(1500);
  setLeds(0);
}

void CalibrateHelper(int numberOfMeasurements, boolean ifCalibratingBlack) {
#if PRINTALLDATA
  if (ifCalibratingBlack)
    Serial.println("\nCalibrating Black");
  else
    Serial.println("\nCalibrating White");
#endif

  for (int i = 0; i < 4; i++) {
    setLeds(1);
    delay(250);
    setLeds(0);
    delay(250);
  }

  setLeds(1);
  delay(250);

  for (int i = 0; i < numberOfMeasurements; i++) {
    for (int pin = 0; pin < totalPhotoResistors; pin++) {
      LDRf[pin] = LDRf[pin] + (float)analogRead(LDR_Pin[pin]);
      delay(2);
    }
#if PRINTALLDATA
    Serial.print(". ");
#endif
  }

  for (int pin = 0; pin < totalPhotoResistors; pin++) {
    if (ifCalibratingBlack) {
      Mx[pin] = round(LDRf[pin] / (float)numberOfMeasurements);
    } else {
      Mn[pin] = round(LDRf[pin] / (float)numberOfMeasurements);
    }
    LDRf[pin] = 0.0;
  }

#if PRINTALLDATA
  Serial.println(" Done!");
#endif
  setLeds(0);
  delay(250);
}

void setLeds(int x) {
  for (int i = 0; i < numLEDs; i++) {
    digitalWrite(led_Pins[i], x);
  }
}

// Read potentiometers
void ReadPotentiometers() {
  SpRead = ReadPotentiometerHelper(S_pin, 0, 4095, 0, 100);
  kPRead = ReadPotentiometerHelper(P_pin, 0, 4095, 0, 100);
  kIRead = ReadPotentiometerHelper(I_pin, 0, 4095, 0, 100);
  kDRead = ReadPotentiometerHelper(D_pin, 0, 4095, 0, 100);
}

int ReadPotentiometerHelper(int pin, int min_res, int max_res, int min_val, int max_val) {
  return map(analogRead(pin), min_res, max_res, min_val, max_val);
}

// Read photoresistors and normalize
void ReadPhotoResistors() {
  for (int i = 0; i < totalPhotoResistors; i++) {
    rawPResistorData[i] = analogRead(LDR_Pin[i]);
    if (Mx[i] != Mn[i]) {
      LDR[i] = map(rawPResistorData[i], Mn[i], Mx[i], 0, 100);
    } else {
      LDR[i] = 50;
    }
    LDR[i] = constrain(LDR[i], 0, 100);
  }
}

// Drive motors
void RunMotors() {
  int leftTarget = NOMINALSPEED + SpRead + M1P;
  int rightTarget = NOMINALSPEED + SpRead + M2P;

  M1SpeedtoMotor = constrain(leftTarget, -255, 255);
  M2SpeedtoMotor = constrain(rightTarget, -255, 255);

  runMotorAtSpeed(LEFT, M1SpeedtoMotor);
  runMotorAtSpeed(RIGHT, M2SpeedtoMotor);
}

void runMotorAtSpeed(side _side, int speed) {
  int mag = abs(speed);
  if (mag > 0 && mag < NOMINALSPEED) {
    mag = NOMINALSPEED;
  }
  mag = min(mag, 255);

  if (_side == LEFT) {
    DriveMotors.setSpeedA(mag);
    if (speed > 0)
      DriveMotors.forwardA();
    else if (speed < 0)
      DriveMotors.backwardA();
    else
      DriveMotors.stopA();
  }
  if (_side == RIGHT) {
    DriveMotors.setSpeedB(mag);
    if (speed > 0)
      DriveMotors.backwardB();
    else if (speed < 0)
      DriveMotors.forwardB();
    else
      DriveMotors.stopB();
  }
}

// Calculate error from line sensor array
void CalcError() {
  MxRead = -99;
  AveRead = 0.0;
  for (int i = 0; i < totalPhotoResistors; i++) {
    if (MxRead < LDR[i]) {
      MxRead = LDR[i];
      highestPResistor = i;
    }
    AveRead = AveRead + (float)LDR[i] / (float)totalPhotoResistors;
  }

  CriteriaForMax = 1.3;
  if (MxRead > CriteriaForMax * AveRead && MxRead > 20) {
    if (highestPResistor != 0)
      leftHighestPR = highestPResistor - 1;
    else
      leftHighestPR = highestPResistor;

    if (highestPResistor != totalPhotoResistors - 1)
      rightHighestPR = highestPResistor + 1;
    else
      rightHighestPR = highestPResistor;

    float numerator = (float)(LDR[leftHighestPR] * leftHighestPR) + (float)(LDR[highestPResistor] * highestPResistor) + (float)(LDR[rightHighestPR] * rightHighestPR);
    float denominator = (float)LDR[leftHighestPR] + (float)LDR[highestPResistor] + (float)LDR[rightHighestPR];

    if (denominator > 0) {
      WeightedAve = numerator / denominator;
      error = (WeightedAve - 3.0);
      last_valid_error = error;
    }
  } else {
    if (last_valid_error > 0) {
      error = 3.0;
    } else if (last_valid_error < 0) {
      error = -3.0;
    }
  }
}

// PID steering controller
void PID_Turn() {
  kP = (float)kPRead * 1.0;
  kI = (float)kIRead * 0.001;
  kD = (float)kDRead * 0.15;

  Turn = error * kP + sumerror * kI + (error - lasterror) * kD;

  if (sumerror > 5)
    sumerror = 5;
  else if (sumerror < -5)
    sumerror = -5;

  if (abs(error) < 0.2)
    sumerror = 0;

  // Steering direction: turns toward line
  if (Turn < 0) {
    M1P = -Turn;
    M2P = Turn;
  }
  else if (Turn > 0) {
    M1P = -Turn;
    M2P = Turn;
  }
  else {
    M1P = 0;
    M2P = 0;
  }

  lasterror = error;
  sumerror = sumerror + error;
}

// Telemetry output for debugging
void Print() {
  Serial.print(" Sp: " + String(SpRead) + " P: " + String(kP) + " I: " + String(kI) + " D: " + String(kD) + " PResistor Val: ");

  for (int i = 0; i < totalPhotoResistors; i++) {
    Serial.print(LDR[i]);
    Serial.print(" ");
  }

  Serial.print(" Error: " + String(error));
  Serial.println(" LMotor: " + String(M1SpeedtoMotor) + " RMotor: " + String(M2SpeedtoMotor));

  setLeds(0);
  delay(100);
  setLeds(1);
  delay(100);
}`,
    },
  ];

  let currentSketchIndex = 0;

  function highlightCode(raw) {
    const esc = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc
      .replace(/(\/\/.*?$|\/\*[\s\S]*?\*\/)/gm, '<span class="tok-cmt">$1</span>')
      .replace(/(#[a-zA-Z_]+)/g, '<span class="tok-pre">$1</span>')
      .replace(/\b(void|int|float|double|bool|const|uint8_t|uint16_t|enum|if|else|for|while|return|sizeof|pinMode|ledcSetup|ledcAttachPin|ledcWrite|digitalWrite|analogRead|constrain|abs|delay|Serial|setup|loop)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-num">$1</span>');
  }

  window.selectSketchTab = function (idx) {
    const sketch = sketches[idx];
    if (!sketch) return;
    currentSketchIndex = idx;
    document.querySelectorAll('[data-code-tab]').forEach((tab, i) => {
      tab.setAttribute('aria-pressed', String(i === idx));
    });
    document.getElementById('code-source').href = sketchRevision + sketch.path;
    document.getElementById('code-panel-body').innerHTML = highlightCode(sketch.code);
    document.querySelector('.code-scroll').scrollTo(0, 0);
  };

  window.copyCurrentCode = function () {
    const sketch = sketches[currentSketchIndex];
    if (!sketch) return;
    if (!navigator.clipboard) {
      showToast('Clipboard unavailable. Select the code to copy it.', 'error');
      return;
    }
    navigator.clipboard.writeText(sketch.code).then(() => {
      showToast('Source copied to clipboard', 'success');
    }).catch(() => {
      showToast('Failed to copy code', 'error');
    });
  };

  window.selectSketchTab(0);
})();
