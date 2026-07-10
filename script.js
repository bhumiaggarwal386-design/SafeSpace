function showTip(mood) {
  const tipDisplay = document.getElementById('tip-text');
  const header = document.querySelector('h1');
  // Update header to acknowledge the user
  header.innerText = "Current Vibe: " + mood;
  // Decision logic for student-specific tips
  const lastMoodDisplay = localStorage.setItem('savedMood',mood);
  
  if (mood === 'Sad') {
    tipDisplay.innerHTML = "<b>Small Wins Strategy:</b> When energy is low, focus only on the next 10 minutes. Drink a glass of water or make your bed. Small actions break the cycle of sadness.";
  } 
  else if (mood === 'Anxious') {
    tipDisplay.innerHTML = "<b>The 3-3-3 Rule:</b> Ground yourself by naming 3 things you see, 3 sounds you hear, and moving 3 body parts. This shifts your brain from worry to reality.";
  } 
  else if (mood === 'Neutral') {
    tipDisplay.innerHTML = "<b>The Change of Scene:</b> Feeling stuck? Step outside for 5 mins of sunlight or move to a different room. A fresh environment resets your mental focus.";
  } 
  else if (mood === 'Good') {
    tipDisplay.innerHTML = "<b>The Pomodoro Power:</b> You have steady energy! Try working in 25-minute bursts followed by a 5-minute break to stay productive without getting tired.";
  } 
  else if (mood === 'Great') {
    tipDisplay.innerHTML = "<b>Share the Energy:</b> High-energy states are perfect for tackling your hardest assignment or calling a friend. Positive action now helps sustain this mood!";
  }
  localStorage.setItem('savedMood',mood);
  lastMoodDisplay.innerText = "Last time, you felt: " + mood;
}
// This runs as soon as the page loads
window.onload = function() {
    const saved = localStorage.getItem('savedMood');
    if (saved) {
        document.getElementById('last-mood').innerText = "Welcome back! Last time, you felt: " + saved;
    }
};
// This runs automatically when the page is opened
window.onload = function() {
    const saved = localStorage.getItem('savedMood');
    if (saved) {
        document.getElementById('last-mood').innerText = "Welcome back! Last time, you felt: " + saved;
    }
};
window.onload = function() {
    const saved = localStorage.getItem('savedMood');
    if (saved) {
        document.getElementById('last-mood').innerText = "Welcome back! On your last visit, you felt: " + saved;
    }
};