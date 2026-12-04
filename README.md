# Big Hero 6ix (Team #50)

Autonomous ESP32-S3 line-following robot and documentation website built by Team #50 for ECE 5 at UC San Diego (Prof. Karcher Morris).

- **Team Members:** Simar Singh, Gavin Huang, John Barojas, Paresh Prabhu Raj
- **Live Project Site:** [https://pareshprabhuraj.github.io/BIGHERO6IX/](https://pareshprabhuraj.github.io/BIGHERO6IX/)
- **Upstream Team Repository:** [pitchfork650/BIGHERO6IX](https://github.com/pitchfork650/BIGHERO6IX)

## My Contributions

- Breadboard wiring, L298N motor driver and 7-channel LDR sensor array bring-up, and hardware pinout documentation (`hardware/ROBOT_HARDWARE_PINOUT_AND_WIRING.md`).
- C++ line-following PID tuning and serial debugging updates (`Updated_line_code.ino`).
- Lab 4 project website (`docs/`), build timeline, poster integration, and GitHub Pages deployment.

## Hardware Pinout (ESP32-S3)

| Subsystem | Pin | Details |
| :--- | :--- | :--- |
| **Left Motor (L298N)** | `IO42` (ENA), `IO41` (IN1), `IO40` (IN2) | PWM speed + direction logic |
| **Right Motor (L298N)** | `IO37` (ENB), `IO39` (IN3), `IO38` (IN4) | PWM speed + direction logic |
| **Photoresistors (LDR)** | `IO8, IO7, IO6, IO5, IO4, IO3, IO2` | Left-to-right 7-channel sensor array |
| **Potentiometers** | `IO13` (Speed), `IO12` (Kp), `IO11` (Ki), `IO10` (Kd) | Real-time analog gain tuning deck |
| **Indicator LED** | `IO46` | Calibration status indicator |

## Project Structure

- `Updated_line_code.ino`: Latest team line-following PID sketch with updated steering signs and serial debug output
- `Robot_LineFollower_Template/`: Base integrated PID line-following sketch
- `ESP32Motor_Driver_Code/`: L298N motor driver direction and PWM spin test
- `ESP32Photoresistor_Code/`: 7-LDR sensor array calibration test
- `ESP32Potentiometer_Code/`: 4-potentiometer gain tuning test
- `docs/`: Static GitHub Pages project website (`index.html`, `style.css`, `app.js`, poster PDF, hardware photos, and Challenge 3 test video)
- `hardware/ROBOT_HARDWARE_PINOUT_AND_WIRING.md`: Complete wiring table and bill of materials

## Uploading Firmware

1. Open `Updated_line_code.ino` (or `Robot_LineFollower_Template/Robot_LineFollower_Template.ino`) in Arduino IDE.
2. Select Target Board: **ESP32S3 Dev Module**.
3. Install library dependency: **L298NX2** by Andrea Lombardo.
4. Set `#define PRINTALLDATA 0` for untethered track runs (or `1` for Serial Monitor debugging at `115200` baud).
5. Disconnect the battery 5V jumper before plugging in USB-C, then click Upload.

## Previewing the Website Locally

The documentation site under `docs/` is static HTML, CSS, and JavaScript with no build step required:

```bash
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`.
