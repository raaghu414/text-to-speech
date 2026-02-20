# 🎙️ YSRK VoiceCraft — Browser-Based Text-to-Speech

> **Transform text into natural speech — right in your browser. No API keys. No sign-ups. No internet required.**

---

## 📖 About

YSRK VoiceCraft is a lightweight text-to-speech web application built with **Node.js** and **Express**. It uses the browser's built-in **Web Speech API** (`window.speechSynthesis`) to convert text into spoken audio — entirely on the client side.

Unlike cloud-based TTS solutions (Google Cloud, AWS Polly, IBM Watson), YSRK VoiceCraft requires **zero configuration**. There are no API keys, no environment variables, and no external service calls. Your text never leaves your browser.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎤 **Voice Selection** | Access all voices installed on your OS — dozens of languages and accents available |
| ⚡ **Speed Control** | Adjust speech rate from 0.25x (very slow) to 3x (very fast) |
| 🎵 **Pitch Control** | Fine-tune voice pitch from 0 (deep) to 2 (high) |
| 🔊 **Volume Control** | Set output volume from 0% (mute) to 100% (full) |
| ▶️ **Full Playback** | Speak, Pause, Resume, and Stop controls |
| 🎨 **Audio Visualizer** | Animated equalizer bars that respond while speech is playing |
| ⌨️ **Keyboard Shortcuts** | `Ctrl+Enter` to speak, `Escape` to stop |
| 📱 **Responsive** | Works on desktop, tablet, and mobile screens |
| 🌙 **Dark Theme** | Premium dark UI with glassmorphism, gradients, and micro-animations |
| 📝 **Character Counter** | Live count with 5,000-character limit per input |
| 🔒 **Private** | Text is processed locally — nothing is sent to any server |
| 🌐 **Offline Ready** | Works without internet after the initial page load |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) | User interface and speech logic |
| **Backend** | Node.js + Express.js | Static file server |
| **Speech Engine** | Web Speech API | Browser-native text-to-speech synthesis |
| **Security** | Helmet.js | HTTP security headers (CSP, XSS protection, etc.) |
| **Logging** | Morgan | HTTP request logging in development |
| **Typography** | Inter (Google Fonts) | Modern, clean font rendering |

---

## 📂 Project Structure

```
voicecraft/
│
├── server.js                 # Entry point — starts Express on port 3000
├── app.js                    # Express app setup (Helmet, Morgan, static serving)
├── package.json              # Dependencies: express, helmet, morgan
│
├── public/                   # All frontend assets (served as static files)
│   ├── index.html            # Main HTML page — full UI layout
│   ├── css/
│   │   └── style.css         # Design system — dark theme, glassmorphism, animations
│   ├── js/
│   │   └── app.js            # Client-side logic — Web Speech API, controls, state
│   ├── images/               # Image assets
│   └── audio/                # Sample audio files
│
├── test/                     # Test files
├── LICENSE                   # Apache 2.0 License
├── CONTRIBUTING.md           # Contribution guidelines
└── README.md                 # You are here
```

---

## 🚀 Getting Started

### Prerequisites

| Requirement | Minimum Version | Download |
|------------|----------------|----------|
| **Node.js** | v14.0+ | [nodejs.org](https://nodejs.org/) |
| **npm** | v6.0+ | Comes with Node.js |
| **Browser** | Any modern browser | Chrome, Edge, Firefox, or Safari |

### Step 1 — Clone the Repository

```bash
git clone https://github.com/your-username/voicecraft.git
cd voicecraft
```

### Step 2 — Install Dependencies

```bash
npm install
```

> This installs only **3 production packages** (Express, Helmet, Morgan) — the entire `node_modules` is ~74 packages.

### Step 3 — Start the Server

```bash
npm start
```

You should see:

```
✨ YSRK VoiceCraft server running at http://localhost:3000
```

### Step 4 — Open in Browser

Navigate to:

```
http://localhost:3000
```

**That's it!** No `.env` files, no API keys, no database setup.

---

## 🎯 How to Use

### Basic Usage

1. **Select a Voice** — Use the dropdown menu at the top. Voices marked with 🖥️ are local (faster), ☁️ are network-based.
2. **Type or Paste Text** — Enter your text in the text area (up to 5,000 characters).
3. **Click "Speak"** — The browser reads your text aloud with an animated visualizer.
4. **Control Playback** — Use Pause, Resume, or Stop buttons during playback.

### Adjusting Speech Settings

| Setting | Slider Range | Default | Effect |
|---------|-------------|---------|--------|
| **Speed** | 0.25x — 3.0x | 1.0x | How fast the voice speaks |
| **Pitch** | 0.0 — 2.0 | 1.0 | How high or low the voice sounds |
| **Volume** | 0% — 100% | 100% | Output audio volume |

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` | Start speaking (or stop if already speaking) |
| `Escape` | Stop speech immediately |

---

## ⚙️ Configuration

### Changing the Port

The server defaults to **port 3000**. Override it with the `PORT` environment variable:

**PowerShell:**
```powershell
$env:PORT=8080; npm start
```

**Command Prompt:**
```cmd
set PORT=8080 && npm start
```

**Linux / macOS:**
```bash
PORT=8080 npm start
```

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────┐
│                     BROWSER                          │
│                                                      │
│   ┌────────────┐   ┌────────────┐   ┌────────────┐  │
│   │ index.html │──▶│  app.js    │──▶│ Web Speech │  │
│   │ + style.css│   │ (client)   │   │ API        │  │
│   └────────────┘   └────────────┘   └─────┬──────┘  │
│                                           │          │
│                                           ▼          │
│                                    ┌─────────────┐   │
│                                    │ OS Speech   │   │
│                                    │ Engine      │   │
│                                    │ + Voices    │   │
│                                    └─────────────┘   │
└──────────────────────────────────────────────────────┘
         ▲
         │  HTTP (serves static files only)
         │
┌────────┴────────┐
│   Express.js    │
│   + Helmet      │
│   + Morgan      │
│   (port 3000)   │
└─────────────────┘
```

**How it works:**

1. **Express** serves the static HTML, CSS, and JS files to the browser.
2. **Client-side JavaScript** accesses the browser's `speechSynthesis` API.
3. A `SpeechSynthesisUtterance` object is created with the user's text, chosen voice, rate, pitch, and volume.
4. The browser's **native speech engine** synthesizes the audio locally.
5. **No data is ever sent to any external server** — everything happens on the client.

---

## 🌐 Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Google Chrome | ✅ Full support | Best voice selection |
| Microsoft Edge | ✅ Full support | Uses Chromium engine |
| Mozilla Firefox | ✅ Supported | Fewer voices available |
| Safari (macOS/iOS) | ✅ Supported | Uses macOS voices |
| Opera | ✅ Supported | Uses Chromium engine |

> **Tip:** The number of available voices depends on your **operating system**. Windows 10/11 includes ~20+ voices, macOS includes ~60+ voices, and Chrome/Edge add additional network voices.

---

## 🔧 Implementation Details

### Voice Loading
Voices are loaded asynchronously via `speechSynthesis.getVoices()`. Since some browsers (Chrome) fire `onvoiceschanged` after the page loads, the app listens for this event and re-populates the dropdown.

### Chrome Keep-Alive Workaround
Chromium-based browsers have a known bug where speech stops after ~15 seconds of continuous playback. YSRK VoiceCraft includes a workaround that periodically pauses and immediately resumes synthesis to prevent this timeout.

### State Machine
The UI follows a clean state machine pattern:

```
idle → speaking → paused → idle
  ↑                  │
  └──────────────────┘ (stop)
```

All button states, visualizer visibility, and status text are driven by this single state.

### Error Handling
The app gracefully handles `interrupted` and `canceled` speech errors (which fire normally when the user stops or changes voices mid-speech) without showing error messages.

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the server on port 3000 |
| `npm run dev` | Same as `npm start` (development mode) |

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines.

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/my-feature`
3. **Commit** your changes: `git commit -m "Add my feature"`
4. **Push** to the branch: `git push origin feature/my-feature`
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](./LICENSE) file for details.

---

<p align="center">
  Made with ❤️ using the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API">Web Speech API</a>
</p>
