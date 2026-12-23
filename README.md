# RedLine OS — Showcase Website

A high-craft, distraction-free, glove-friendly **Android Motorcycling Cockpit OS** showcase website built with **React 18**, **Tailwind CSS**, and an **Apple Liquid Glass + Cyberpunk HUD** aesthetic.

## Features

- **Hero & Direct APK Download**:
  - Custom RedLine OS emblem (`assets/logo.png`) and cyber-glass typography (`Orbitron`, `Space Grotesk`, `JetBrains Mono`).
  - Live GitHub Release Badge fetched dynamically from `https://api.github.com/repos/theRedDragonEmperor/Red-Line-OS/releases/latest` (version tag, release date, and APK size).
  - Direct `.apk` download links on all primary CTAs.
- **Interactive 3D Cockpit Preview**:
  - Mouse-parallax 3D landscape smartphone chassis.
  - **60% Map + 40% Media Deck + 2-Layer OS Taskbar**.
  - Interactive toggles for **Cockpit Theme** (`RedLine Dark`, `Sun Daylight`, `OLED Minimal`), **Brand Accent** (`Red`, `KTM Orange`, `Kawa Green`, `Yamaha Blue`), and **Map Style** (`Stealth`, `Terrain`, `Satellite`).
  - Live interactive **50 Hz IMU Lean Calibrate**, **Route Profile** (`Twisty` / `Fastest` / `Gravel`), and **Media Bridge** (`Spotify` / `Mochy` / `YT Music`).
- **Live Feature Bento Grid**:
  - Filterable glass cards for **Navigation & Touring**, **Media, Lyrics & Calls**, **Telemetry & Garage**, and **Safety & OTA**.
- **Hardware & Companion Showcase**:
  - **WearOS + Apple Watch BLE GATT** haptic alerts.
  - **OBD-II ELM327 / BLE** ECU sync with interactive `Rev Test` simulation (Gear, RPM, Coolant °C).
- **System Requirements & Installation Guide**:
  - 4-step setup guide (`Android 8.0+ / minSdk 26`, `Landscape Handlebar Mount`, `Notification Access`, `Battery Unrestricted`).

## Project Structure

```text
Red-Line-OS-webx/
├── index.html      # Entry point (Fonts, Tailwind CSS CDN, React 18, Babel)
├── styles.css      # Apple Liquid Glass, HUD grid, CRT scanlines, 8-LED shift-light
├── app.jsx         # Interactive React components
├── assets/
│   └── logo.png    # RedLine OS app logo & favicon
└── README.md       # Project documentation
```

## Running Locally

Because the site is completely self-contained, you can open `index.html` directly in any modern browser or serve it with any static file server.
