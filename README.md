# Audio Player NG (Next Generation) (`audioplayer-ng`)

[English](README.md) | [日本語](README.ja.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue)](https://goto920.github.io/audioplayer-ng/)

A high-quality pitch- and tempo-shifting audio player for vocal and instrumental practice, powered by the Web Audio API and WebAssembly (Signalsmith Stretch).

Designed specifically for musicians (such as drummers, guitarists, and vocalists) practicing phrase repetitions, it features a 2-second interval during A-B repeat, a peak waveform seekbar with up to 32x zoom, fine pitch tuning in cents, and full offline functionality (PWA).

![Audio Player NG Screenshot](./screenshot.png)

---

## 🔗 Live Demo

- **Web App**: [https://goto920.github.io/audioplayer-ng/](https://goto920.github.io/audioplayer-ng/)
- **Legacy Version (for iOS 12 / older devices)**: [https://goto920.github.io/variable-speed-pitch-audio-player/](https://goto920.github.io/variable-speed-pitch-audio-player/)

---

## ✨ Key Features

- **High-Quality Time-Stretch & Pitch-Shift**
  - Powered by **Signalsmith Stretch**, a C++ / WebAssembly DSP engine used in commercial DAWs.
  - Smoothly shifts tempo (`50%`–`200%`) and pitch (`±12` semitones) while preserving sharp transients and audio clarity.
- **Musician-First A-B Repeat with 2-Second Interval**
  - Loop challenging phrases between custom **A** and **B** points down to tenths of a second.
  - Automatically pauses for **2 seconds** (with a countdown indicator) upon reaching Point B before restarting at Point A, giving you time to reset your hands or drumsticks.
- **Up to 32x Zoom & Auto-Tracking Peak Waveform Seekbar**
  - Pre-calculates audio amplitude peaks on load for zero-overhead rendering.
  - Clearly visualizes drum transients (kick, snare) for pinpoint cueing, and automatically scrolls to keep the playhead centered while zoomed in (`1x`–`32x`).
  - Dragging inside an active A-B loop automatically clamps/snaps seeking within the A–B range.
- **Fine Pitch Tuning (Semitones & Cents)**
  - Adjust key in `±12` semitones and fine-tune by `1 cent` (`±50¢`).
  - Includes quick presets for **A = 440Hz (±0¢)** and **A = 442Hz (+8¢)** to match concert/piano pitch.
- **Volume Control with Safety Presets**
  - Adjust gain from `-40 dB` (Mute) up to `+6 dB`, with quick buttons for **Mute**, **-6 dB (Recommended default to prevent clipping)**, and **0 dB (Original)**.
- **Client-Side WAV & MP3 Export**
  - Render pitch- and tempo-shifted audio completely offline in the browser using `OfflineAudioContext`.
  - **WAV**: Fast lossless 16-bit PCM rendering.
  - **MP3**: Compact 192 kbps encoding via LAME (`@breezystack/lamejs`).
  - Exports only the A–B interval automatically when A-B Repeat is enabled, embedding pitch, tempo, and range metadata into the filename.
- **PWA & 100% Offline Support**
  - Service Worker (Workbox) precaches HTML, JS, CSS, images, and `.wasm` assets locally for full offline operation in signal-free studios or airplane mode.
  - Automatically checks for app updates hourly and on tab focus, displaying an instant update prompt.
- **Responsive UI, Bilingual Support & Legacy Fallback**
  - Auto-detects browser language (`EN` / `JA`) with one-tap switching and an integrated Quick User Guide modal.
  - Checks for `AudioContext`, `AudioWorkletNode`, and `WebAssembly` support, guiding legacy devices (e.g., iOS 12) to the Legacy Player.

---

## 📱 Supported Environments

- **Desktop**: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge (latest versions)
- **Tablet / Smartphone**:
  - iPadOS / iOS 14.5 or later (Safari / Chrome)
  - Android 10 or later (Chrome)
  - *For iOS 12 or older devices, please use the [Legacy Version](https://goto920.github.io/variable-speed-pitch-audio-player/).*

---

## 🛠 Tech Stack

- **Core**: React 18, TypeScript
- **Build Tool**: Vite
- **Audio Engine**: Web Audio API, WebAssembly (Wasm)
- **Time-Stretch / Pitch-Shift**: [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/)
- **MP3 Encoder**: [@breezystack/lamejs](https://github.com/breezystack/lamejs)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **PWA**: `vite-plugin-pwa` (Workbox)

---

## 📂 Directory Structure

    .
    ├── vite.config.ts                  # Vite, Tailwind CSS v4, & PWA (Workbox) configuration
    └── src/
        ├── main.tsx                    # React application entry point
        ├── App.tsx                     # Root UI, playback/loop state, & PWA update handling
        ├── vite-env.d.ts               # Vite/PWA types & __BUILD_VERSION__ declaration
        ├── types.ts                    # Shared TypeScript interfaces (Lang, PlayerState)
        ├── messages.ts                 # EN/JA localization, time formatting, & compatibility check
        ├── components/
        │   └── Waveform.tsx            # Zoomable (1x–32x) Canvas peak waveform & drag seekbar
        ├── engine/
        │   └── AudioEngine.ts          # Web Audio + Signalsmith Stretch engine & offline export
        └── lib/
            ├── wav.ts                  # AudioBuffer to 16-bit PCM WAV Blob encoder
            └── mp3.ts                  # AudioBuffer to MP3 Blob encoder (LAME)

---

## 🧩 File Roles & Core Methods

### Configuration & Entry

- **`vite.config.ts`**
  - Configures React, `@tailwindcss/vite`, and `vite-plugin-pwa` (`registerType: 'prompt'`) to precache `js`, `css`, `html`, `ico`, `png`, `svg`, and `wasm` assets.
  - Computes a JST build timestamp injected globally as `__BUILD_VERSION__`.
- **`src/main.tsx` / `src/vite-env.d.ts`**
  - Mounts `<App />` into `#root` with `StrictMode` and declares TypeScript ambient types (`__BUILD_VERSION__`, Vite/PWA clients).
- **`src/App.tsx`**
  - Integrates `AudioEngine`, `Waveform`, PWA update registration (`useRegisterSW` polling hourly and on `visibilitychange`), compatibility warnings, and the Quick User Guide modal.
  - Key handlers:
    - `handleFileChange(e)`: Loads user-selected audio/video files via `engine.loadFile()`, resets A-B markers, and updates duration.
    - `handleEndReached()`: Handles track completion or Point B arrival; when A-B Repeat is enabled, pauses and runs a 2-second countdown before resuming from Point A.
    - `togglePlay()` / `handleSeek(time)` / `handleRewindToStart()`: Controls playback, seeking, and jumping back to Point A (or `0:00`).
    - `updatePitch(semi, cnt)` / `handleTempoChange(newTempo)` / `handleVolumeChange(newVol)` / `toggleMute()`: Updates real-time DSP pitch, speed, and dB gain.
    - `handleExport()`: Renders MP3 (`192 kbps`) or WAV via `AudioEngine` (scoped to A–B when loop is active) and triggers file download.

### Audio Engine & Encoders (`src/engine/`, `src/lib/`)

- **`src/engine/AudioEngine.ts`**
  - Wraps `AudioContext`, `GainNode`, and `SignalsmithStretch` (Wasm AudioWorklet).
  - Key methods:
    - `loadFile(file)`: Decodes audio data into channel buffers and pre-computes waveform peaks (`calculatePeaks()`) without initializing the Wasm node upfront (preventing Safari audio-permission timeout issues).
    - `setupStretchNode()`: Lazily initializes `SignalsmithStretch`, attaches the `0.05s` progress callback, feeds channel buffers, and connects the audio graph on user-initiated playback.
    - `calculatePeaks(channelData)`: Downsamples channel amplitudes (`40` points/sec, minimum `600` bars) with power scaling (`max^0.7`) for clear transient visibility.
    - `play(offsetSec)` / `pause()` / `stop()` / `seek(targetSec)`: Controls scheduled Wasm stretch playback and transport position.
    - `setTempo(tempo)` / `setPitch(semitones, cents)` / `setVolume(db)`: Updates stretch rate, combined pitch (`semitones + cents / 100`), and linear gain (`10^(db/20)`).
    - `exportWav(startSec, endSec)` / `exportMp3(startSec, endSec, kbps)`: Uses `OfflineAudioContext` and `SignalsmithStretch` to render the requested range faster than real time and returns a `Blob`.
    - `disposeCurrentSound()`: Stops playback, drops Wasm buffers, and disconnects nodes when loading a new file.
- **`src/lib/wav.ts`**
  - `audioBufferToWavBlob(buffer)`: Interleaves channel data, writes a standard 44-byte RIFF/WAVE header, quantizes samples to 16-bit signed PCM, and returns an `audio/wav` `Blob`.
- **`src/lib/mp3.ts`**
  - `audioBufferToMp3Blob(buffer, kbps)`: Converts `Float32Array` channels to `Int16Array` and encodes frames (`1152` samples per block) using `Mp3Encoder` from `@breezystack/lamejs`, returning an `audio/mp3` `Blob`.

### UI Components & Utilities (`src/components/`, `src/messages.ts`, `src/types.ts`)

- **`src/components/Waveform.tsx`**
  - Renders the peak bars and A-B loop highlight region onto a high-DPI `<canvas>` (`1x` to `32x` zoom in 2x steps).
  - Auto-scrolls the horizontal container to center the red playhead during zoomed playback.
  - Supports mouse and touch drag-seeking (`handleSeekFromEvent()`), clamping targets to `[loopA, loopB]` when A-B Repeat is active.
- **`src/messages.ts`**
  - Provides `messages` (`ja` / `en` UI strings and Quick Guide items), `getDefaultLang()`, `formatTime(secs)` (`mm:ss.d`), and `checkCompatibility()` (`AudioContext`, `AudioWorkletNode`, and `WebAssembly.instantiate` checks).
- **`src/types.ts`**
  - Defines `Lang` and `PlayerState` TypeScript types.

---

## 💻 Development

    # Clone the repository
    git clone https://github.com/goto920/audioplayer-ng.git
    cd audioplayer-ng

    # Install dependencies
    npm install

    # Start development server (HMR)
    npm run dev

    # Build for production (outputs to dist/)
    npm run build

    # Preview production build locally (verify PWA / Service Worker)
    npm run preview

    # Build & deploy to gh-pages branch
    npm run deploy

---

## 📄 License

This project is licensed under the MIT License.

---

## 👏 Credits & Acknowledgments

- **Author**: Kunio Goto ([@goto920](https://github.com/goto920))
- **Audio DSP Engine**: [Signalsmith Stretch](https://signalsmith-audio.co.uk/code/stretch/) by Geraint Luff
- **MP3 Encoding**: LAME / [@breezystack/lamejs](https://github.com/breezystack/lamejs)
- **Development Assistance**: Developed with the assistance of Google Gemini (AI Studio)
