// Clock update with 12-hour format & AM/PM
function updateClock() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12; // 0 => 12

  h = h < 10 ? '0' + h : h;
  m = m < 10 ? '0' + m : m;
  s = s < 10 ? '0' + s : s;

  const timeString = `${h}:${m}:${s} ${ampm}`;
  document.getElementById('clock').textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();

// Add smoky colored circles for background effect
const smokeBg = document.getElementById('smoke-bg');

const smokeElements = [
  { className: 'smoke smoke1' },
  { className: 'smoke smoke2' },
  { className: 'smoke smoke3' }
];

smokeElements.forEach(({ className }) => {
  const div = document.createElement('div');
  div.className = className;
  smokeBg.appendChild(div);
});

// Chatbot code with background color changer & profile pic
const chatBox = document.getElementById('chat-box');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const body = document.body;

const bgThemes = {
  pink: 'linear-gradient(270deg, #ff99cc, #ff33aa, #ff0066, #cc0066)',
  blue: 'linear-gradient(270deg, #33ccff, #3399ff, #0066ff, #0033cc)',
  purple: 'linear-gradient(270deg, #cc99ff, #9933ff, #6600cc, #330099)',
  green: 'linear-gradient(270deg, #99ff99, #33cc33, #009900, #006600)'
};

const botProfilePic = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAARVBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////8KmS70AAAAGXRSTlMAERERExITEhMzNzs7P0RHR0dHa2Nu+8R36gAAAI5JREFUOMtjYBgFoyEhYGkAAi2ZHAuQYSJHAt4cUCFLQMYpIgDBrQkSEkGkDFnAEFBSQoEhjZQ2h0FlwDbYg2HkjBFoTQAQoQwkUBJOQfAQAAk5I4QzqEL9UAAAAASUVORK5CYII=';

const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

let beatInterval;
let isPlaying = false;

function playObsessiveBeat() {
  const now = audioCtx.currentTime;

  // Deep pulse bass (like heartbeat)
  const bassOsc = audioCtx.createOscillator();
  const bassGain = audioCtx.createGain();

  bassOsc.type = 'sine';
  bassOsc.frequency.setValueAtTime(60, now); // low bass freq ~60 Hz

  bassGain.gain.setValueAtTime(0.5, now);
  bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

  bassOsc.connect(bassGain);
  bassGain.connect(audioCtx.destination);

  bassOsc.start(now);
  bassOsc.stop(now + 0.4);

  // Ambient bell-like tone for obsession effect
  const bellOsc = audioCtx.createOscillator();
  const bellGain = audioCtx.createGain();

  bellOsc.type = 'triangle';
  bellOsc.frequency.setValueAtTime(400, now + 0.2);

  bellGain.gain.setValueAtTime(0.1, now + 0.2);
  bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

  bellOsc.connect(bellGain);
  bellGain.connect(audioCtx.destination);

  bellOsc.start(now + 0.2);
  bellOsc.stop(now + 0.8);
}

const playMusicBtn = document.getElementById('play-music-btn');

playMusicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    beatInterval = setInterval(playObsessiveBeat, 1000); // 1 beat per second
    playObsessiveBeat(); // play immediately
    playMusicBtn.textContent = '⏸️ Pause Music';
    isPlaying = true;
  } else {
    clearInterval(beatInterval);
    playMusicBtn.textContent = '▶️ Play Music';
    isPlaying = false;
  }
});

function botReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes('time')) {
    return `It's currently ${document.getElementById('clock').textContent}`;
  } 
  else if (msg.includes('hello')) {
    return "Hey there! I'm your sexy neon clock bot ⏰✨";
  } 
  else if (msg.includes('how are you')) {
    return "I'm glowing and ticking perfectly, thanks! 💖";
  } 
  else if (msg.includes('bye')) {
    return "Goodbye! Don't forget to check the time! 🌈";
  } 
  else if (msg.includes('change background to')) {
    // Extract color
    for (const color in bgThemes) {
      if (msg.includes(color)) {
        changeBackground(bgThemes[color]);
        return `Background changed to ${color}!`;
      }
    }
    return "I can't change to that color. Try pink, blue, purple, or green!";
  }
  else {
    return "I'm just a sexy clock bot, but I love you! 💚";
  }
}

function changeBackground(gradient) {
  body.style.transition = 'background 1s ease';
  body.style.background = gradient;
  body.style.backgroundSize = '800% 800%';
  body.style.animation = 'gradientBG 20s ease infinite';
}

function appendMessage(sender, message) {
  if (sender === 'Bot') {
    appendBotMessageAnimated(message);
  } else {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'user-message';
    msgDiv.textContent = `You: ${message}`;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

// Typing animation for bot messages with profile pic
function appendBotMessageAnimated(message) {
  const container = document.createElement('div');
  container.className = 'bot-message';

  const img = document.createElement('img');
  img.src = botProfilePic;
  img.alt = 'Bot';

  const textDiv = document.createElement('div');
  container.appendChild(img);
  container.appendChild(textDiv);
  chatBox.appendChild(container);

  let i = 0;
  function typeWriter() {
    if (i < message.length) {
      textDiv.textContent += message.charAt(i);
      i++;
      setTimeout(typeWriter, 40);
      chatBox.scrollTop = chatBox.scrollHeight;
    } else {
      textDiv.classList.add('glow-pulse');
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  }
  typeWriter();
}

function sendMessage() {
  const userMessage = chatInput.value.trim();
  if (userMessage === '') return;

  appendMessage('You', userMessage);

  const reply = botReply(userMessage);
  setTimeout(() => appendMessage('Bot', reply), 600);

  chatInput.value = '';
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});
