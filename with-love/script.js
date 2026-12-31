const hearts = document.getElementById('hearts');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function sendHearts(count) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'flying-heart';
    el.textContent = ['♡', '♥', '✧'][i % 3];
    el.style.left = Math.round(Math.random() * 100) + '%';
    el.style.fontSize = (16 + Math.random() * 28) + 'px';
    el.style.animationDelay = (Math.random() * 0.8) + 's';
    hearts.append(el);
    el.addEventListener('animationend', () => el.remove(), {once:true});
  }
}
function activateLetter() {
  document.getElementById('open-letter').addEventListener('click', () => {
    document.getElementById('letter').scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth'});
    sendHearts(18);
  });
  const notes = ["If I could give you one thing, it would be the ability to see how precious you are to me.", "May you never doubt that you are worthy of love, joy, and every beautiful thing.", "I am grateful for you, Abiola. Happy New Year, my love."];
  let nextNote = 0;
  document.getElementById('heart-button').addEventListener('click', () => {
    document.getElementById('love-note').textContent = notes[nextNote++ % notes.length];
    sendHearts(26);
  });
  document.querySelectorAll("video").forEach(video => {
    video.addEventListener("play", () => {
      document.querySelectorAll("video").forEach(other => {
        if (other !== video) other.pause();
      });
    });
  });
}
const entrance = document.getElementById("entrance");
const form = document.getElementById("entrance-form");
const nameField = document.getElementById("recipient-name");
const feedback = document.getElementById("name-feedback");
form.addEventListener("submit", event => {
  event.preventDefault();
  const enteredName = nameField.value.trim().toLocaleLowerCase("en");
  if (enteredName !== "abiola") {
    feedback.textContent = enteredName ? "Not quite, my love. Try your first name again." : "Enter your first name to continue.";
    nameField.setAttribute("aria-invalid", "true");
    nameField.focus();
    return;
  }
  const template = document.getElementById("letter-template");
  entrance.replaceWith(template.content.cloneNode(true));
  template.remove();
  document.title = "For Abiola, with love";
  activateLetter();
  window.scrollTo({top: 0, behavior: "instant"});
  document.getElementById("cover-title").focus({preventScroll:true});
  sendHearts(30);
});
nameField.addEventListener("input", () => {
  feedback.textContent = "";
  nameField.removeAttribute("aria-invalid");
});
