# Joystick-Controlled Maze Game over MQTT

**English** | [Português](README.pt-BR.md)

![Maze game controlled by the virtual joystick over MQTT](docs/demo.gif)

A browser maze game controlled in real time by an analog joystick connected to an ESP32. The two sides communicate only through MQTT messages, so the game can also be played with a **virtual joystick**, without any hardware.

This is an academic project developed at IFPE (Federal Institute of Pernambuco, Brazil) to bring together embedded systems, IoT messaging and a web frontend.

## How it works

```mermaid
flowchart LR
    A[ESP32 + analog joystick] -->|MQTT| C[MQTT broker]
    B[Virtual joystick<br/>in the browser] -->|MQTT over WebSocket| C
    C -->|MQTT over WebSocket| D[Maze game<br/>in the browser]
```

1. The ESP32 reads the joystick's two analog axes and averages the samples to reduce noise.
2. It compares the reading with the resting position measured at startup. Movements inside a dead zone are ignored.
3. It publishes `up`, `down`, `left` or `right` to the `/ifpe/ads/joystick` topic. While the joystick is held, the command is repeated every 500 ms.
4. The game subscribes to the same topic and moves the player. Every level is a new random maze, and there is no last level. Mazes grow until level 7 and then keep the same size.

## Tech stack

- **Firmware:** C, ESP-IDF v5, FreeRTOS
- **Messaging:** MQTT, Mosquitto
- **Frontend:** HTML, CSS, JavaScript, Canvas, [MQTT.js](https://github.com/mqttjs/MQTT.js) (loaded from a CDN)
- **Hardware:** ESP32 DevKit V1 (ESP32-WROOM-32D) and an analog joystick

## Try it without hardware

You need a browser, Python 3 (used only to serve the files) and an internet connection.

1. Clone the repository and serve the `labirinto/` folder:

   ```bash
   git clone https://github.com/Marina-Flores/joystick-mqtt-labirinto.git
   cd joystick-mqtt-labirinto
   python3 -m http.server 8000 --bind 127.0.0.1 --directory labirinto
   ```

2. Open the game and the joystick in two windows, side by side. Replace `my-unique-topic` with a name of your own, the same in both addresses:

   ```
   http://localhost:8000/?broker=wss://broker.hivemq.com:8884/mqtt&topic=my-unique-topic
   http://localhost:8000/joystick.html?broker=wss://broker.hivemq.com:8884/mqtt&topic=my-unique-topic
   ```

3. When both pages show "Conectado" (connected), drag the red circle or use the arrow keys in the joystick window.

These addresses use a public broker, where anyone can read or publish to your topic. Do not send sensitive data.

## Run it with a local broker

1. Install [Mosquitto](https://mosquitto.org/download/) and start it from the repository root:

   ```bash
   mosquitto -c mosquitto.conf
   ```

   The included configuration opens port 1883 for the ESP32 and port 9001 for the browser (WebSocket). It accepts connections without a password, so use it only on a trusted local network.

2. Serve the `labirinto/` folder as shown above, then open `http://localhost:8000` and `http://localhost:8000/joystick.html`.

By default, both pages connect to port 9001 on the host that serves them and use the `/ifpe/ads/joystick` topic. Use the `broker` and `topic` URL parameters to change this.

## Run it with the ESP32

1. Install [ESP-IDF](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/).
2. Connect the joystick: horizontal axis (VRx) to GPIO34 and vertical axis (VRy) to GPIO35.
3. In `esp32_with_joystick/main/app_main.c`, set `WIFI_SSID`, `WIFI_PASS` and `MQTT_URI`, for example `mqtt://192.168.1.100:1883`. Do not commit your Wi-Fi password.
4. From the `esp32_with_joystick/` folder, build and flash the firmware, replacing `PORT` with your serial port:

   ```bash
   idf.py set-target esp32
   idf.py build
   idf.py -p PORT flash monitor
   ```

Leave the joystick at rest while the board starts, because that is when it measures the center position.

## Project structure

```
esp32_with_joystick/   ESP32 firmware
labirinto/             Maze game, maze generator and virtual joystick
docs/                  Demo GIF
mosquitto.conf         Broker configuration for local testing
README.pt-BR.md        Documentation in Portuguese
```
