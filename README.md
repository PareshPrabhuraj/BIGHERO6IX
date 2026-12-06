# Big Hero 6ix (ECE 5 Line-Following Robot)

ESP32-S3 line-following robot and project website for UC San Diego ECE 5 (Fall 2026).

- **Website:** [https://pareshprabhuraj.github.io/BIGHERO6IX/](https://pareshprabhuraj.github.io/BIGHERO6IX/)

## Competition Results (Team 50, Noon Section)

- **Drag Race:** 4th place (9.75s)
- **Frequency Sweep:** 11th place (distance 4.25, 25.5s; `S: 30, P: 80, I: 0, D: 4.0`)
- **Circuit (Loop):** 5th place (14 official laps; `S: 48, P: 45.60, I: 0, D: 6.0`)

## Pinout (ESP32-S3)

| Part | Pins | Notes |
| :--- | :--- | :--- |
| **Left Motor (L298N)** | `IO42` (ENA), `IO41` (IN1), `IO40` (IN2) | PWM speed and direction |
| **Right Motor (L298N)** | `IO37` (ENB), `IO39` (IN3), `IO38` (IN4) | PWM speed and direction |
| **Photoresistors (7×)** | `IO8, IO7, IO6, IO5, IO4, IO3, IO2` | Left-to-right line sensor array |
| **Potentiometers (4×)** | `IO13` (Speed), `IO12` (Kp), `IO11` (Ki), `IO10` (Kd) | On-robot tuning knobs |
| **Calibration LED** | `IO46` | Blinks during white/black calibration |

## Files

- `Updated_line_code.ino`: Main PID line-following sketch with startup white/black calibration and serial debug toggle
- `Robot_LineFollower_Template/`: Base line-follower template sketch
- `ESP32Motor_Driver_Code/`: L298N motor direction and speed test
- `ESP32Photoresistor_Code/`: 7-sensor photoresistor read test
- `ESP32Potentiometer_Code/`: 4-potentiometer read test
- `hardware/ROBOT_HARDWARE_PINOUT_AND_WIRING.md`: Wiring notes and parts list
- `docs/`: Project website (`index.html`, `style.css`, `app.js`, competition photos/videos, and poster PDF)

## Uploading Code

1. Open `Updated_line_code.ino` in Arduino IDE.
2. Select **ESP32S3 Dev Module** and install the **L298NX2** library.
3. Set `#define PRINTALLDATA 0` for track runs (or `1` for Serial Monitor debugging at `9600` baud).
4. Unplug the battery 5V jumper before connecting USB-C, then upload.
