/**
 * VoiceCraft — Browser Text-to-Speech using the Web Speech API
 * No API keys required. Everything runs client-side.
 */

(function () {
  'use strict';

  // ── DOM References ───────────────────────────────────
  const DOM = {
    voiceSelect: document.getElementById('voiceSelect'),
    textInput: document.getElementById('textInput'),
    charCount: document.getElementById('charCount'),
    clearBtn: document.getElementById('clearBtn'),
    speakBtn: document.getElementById('speakBtn'),
    speakIcon: document.getElementById('speakIcon'),
    speakLabel: document.getElementById('speakLabel'),
    pauseBtn: document.getElementById('pauseBtn'),
    resumeBtn: document.getElementById('resumeBtn'),
    stopBtn: document.getElementById('stopBtn'),
    visualizer: document.getElementById('visualizer'),
    statusText: document.getElementById('statusText'),
    rateSlider: document.getElementById('rateSlider'),
    pitchSlider: document.getElementById('pitchSlider'),
    volumeSlider: document.getElementById('volumeSlider'),
    rateValue: document.getElementById('rateValue'),
    pitchValue: document.getElementById('pitchValue'),
    volumeValue: document.getElementById('volumeValue'),
  };

  // ── State ────────────────────────────────────────────
  const synth = window.speechSynthesis;
  let voices = [];
  let currentUtterance = null;
  let isSpeaking = false;
  let isPaused = false;

  // ── Check Support ────────────────────────────────────
  if (!synth) {
    DOM.textInput.value = 'Sorry, your browser does not support the Web Speech API. Please try Chrome, Edge, or Safari.';
    DOM.speakBtn.disabled = true;
    return;
  }

  // ── Voice Loading ────────────────────────────────────
  function loadVoices() {
    voices = synth.getVoices();
    if (!voices.length) return;

    // Sort: local voices first, then by language, then by name
    voices.sort((a, b) => {
      if (a.localService !== b.localService) return a.localService ? -1 : 1;
      const langCmp = a.lang.localeCompare(b.lang);
      if (langCmp !== 0) return langCmp;
      return a.name.localeCompare(b.name);
    });

    DOM.voiceSelect.innerHTML = '';
    voices.forEach((voice, index) => {
      const option = document.createElement('option');
      const flag = voice.localService ? '🖥️' : '☁️';
      option.value = index;
      option.textContent = `${flag} ${voice.name} (${voice.lang})`;
      DOM.voiceSelect.appendChild(option);
    });

    // Default to first English voice
    const englishIdx = voices.findIndex(v => v.lang.startsWith('en'));
    if (englishIdx !== -1) {
      DOM.voiceSelect.value = englishIdx;
    }
  }

  // Voices can load async in some browsers
  loadVoices();
  if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = loadVoices;
  }

  // ── Character Count ──────────────────────────────────
  function updateCharCount() {
    const len = DOM.textInput.value.length;
    DOM.charCount.textContent = `${len.toLocaleString()} / 5,000`;
  }

  updateCharCount();
  DOM.textInput.addEventListener('input', updateCharCount);

  // ── Slider Display Updates ───────────────────────────
  DOM.rateSlider.addEventListener('input', () => {
    DOM.rateValue.textContent = `${parseFloat(DOM.rateSlider.value).toFixed(1)}x`;
  });

  DOM.pitchSlider.addEventListener('input', () => {
    DOM.pitchValue.textContent = parseFloat(DOM.pitchSlider.value).toFixed(1);
  });

  DOM.volumeSlider.addEventListener('input', () => {
    DOM.volumeValue.textContent = `${Math.round(DOM.volumeSlider.value * 100)}%`;
  });

  // ── Speech Functions ─────────────────────────────────
  function speak() {
    const text = DOM.textInput.value.trim();
    if (!text) return;

    // Cancel any ongoing speech
    if (synth.speaking) {
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    currentUtterance = utterance;

    // Apply settings
    const selectedVoice = voices[parseInt(DOM.voiceSelect.value, 10)];
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    }
    utterance.rate = parseFloat(DOM.rateSlider.value);
    utterance.pitch = parseFloat(DOM.pitchSlider.value);
    utterance.volume = parseFloat(DOM.volumeSlider.value);

    // Event handlers
    utterance.onstart = () => {
      isSpeaking = true;
      isPaused = false;
      updateUI('speaking');
    };

    utterance.onend = () => {
      isSpeaking = false;
      isPaused = false;
      currentUtterance = null;
      updateUI('idle');
    };

    utterance.onerror = (event) => {
      // 'interrupted' and 'canceled' are expected when user stops/changes speech
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      console.error('Speech error:', event.error);
      isSpeaking = false;
      isPaused = false;
      currentUtterance = null;
      updateUI('idle');
      DOM.statusText.textContent = `Error: ${event.error}`;
    };

    utterance.onpause = () => {
      isPaused = true;
      updateUI('paused');
    };

    utterance.onresume = () => {
      isPaused = false;
      updateUI('speaking');
    };

    synth.speak(utterance);
  }

  function pauseSpeech() {
    if (synth.speaking && !synth.paused) {
      synth.pause();
    }
  }

  function resumeSpeech() {
    if (synth.paused) {
      synth.resume();
    }
  }

  function stopSpeech() {
    synth.cancel();
    isSpeaking = false;
    isPaused = false;
    currentUtterance = null;
    updateUI('idle');
  }

  // ── UI State Manager ─────────────────────────────────
  function updateUI(state) {
    switch (state) {
      case 'speaking':
        DOM.speakBtn.disabled = true;
        DOM.pauseBtn.disabled = false;
        DOM.pauseBtn.classList.remove('hidden');
        DOM.resumeBtn.classList.add('hidden');
        DOM.stopBtn.disabled = false;
        DOM.visualizer.classList.remove('hidden', 'paused');
        DOM.statusText.textContent = 'Speaking...';
        break;

      case 'paused':
        DOM.speakBtn.disabled = true;
        DOM.pauseBtn.classList.add('hidden');
        DOM.resumeBtn.classList.remove('hidden');
        DOM.stopBtn.disabled = false;
        DOM.visualizer.classList.remove('hidden');
        DOM.visualizer.classList.add('paused');
        DOM.statusText.textContent = 'Paused';
        break;

      case 'idle':
      default:
        DOM.speakBtn.disabled = false;
        DOM.pauseBtn.disabled = true;
        DOM.pauseBtn.classList.remove('hidden');
        DOM.resumeBtn.classList.add('hidden');
        DOM.stopBtn.disabled = true;
        DOM.visualizer.classList.add('hidden');
        DOM.visualizer.classList.remove('paused');
        break;
    }
  }

  // ── Event Listeners ──────────────────────────────────
  DOM.speakBtn.addEventListener('click', speak);
  DOM.pauseBtn.addEventListener('click', pauseSpeech);
  DOM.resumeBtn.addEventListener('click', resumeSpeech);
  DOM.stopBtn.addEventListener('click', stopSpeech);

  DOM.clearBtn.addEventListener('click', () => {
    DOM.textInput.value = '';
    updateCharCount();
    stopSpeech();
    DOM.textInput.focus();
  });

  // ── Keyboard Shortcut ────────────────────────────────
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to speak
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (isSpeaking) {
        stopSpeech();
      } else {
        speak();
      }
    }
    // Escape to stop
    if (e.key === 'Escape' && isSpeaking) {
      stopSpeech();
    }
  });

  // ── Cleanup on page unload ───────────────────────────
  window.addEventListener('beforeunload', () => {
    if (synth.speaking) {
      synth.cancel();
    }
  });

  // ── Chrome bug workaround: voices may load late ──────
  // Some Chromium browsers drop speech after 15s, this keeps it alive
  let keepAliveInterval = null;

  function startKeepAlive() {
    if (keepAliveInterval) return;
    keepAliveInterval = setInterval(() => {
      if (synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 14000);
  }

  function stopKeepAlive() {
    if (keepAliveInterval) {
      clearInterval(keepAliveInterval);
      keepAliveInterval = null;
    }
  }

  // Attach keep-alive to speak/stop lifecycle
  const origSpeak = speak;
  // Override is done via event listeners already bound, so we hook into updateUI
  const origUpdateUI = updateUI;
  // We can't reassign const, so we wrap via the event mechanism.
  // Instead, let's add listeners on the utterance in the speak function — already done above.
  // We'll just start/stop keepalive from a MutationObserver-like approach:
  const observer = new MutationObserver(() => {
    if (!DOM.visualizer.classList.contains('hidden')) {
      startKeepAlive();
    } else {
      stopKeepAlive();
    }
  });
  observer.observe(DOM.visualizer, { attributes: true, attributeFilter: ['class'] });

})();
