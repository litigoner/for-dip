// Show Valentine's Dialog
function showDialog() {
  document.getElementById("dialog").classList.remove("hidden");
  // Setup escape for the no button after dialog is shown
  setTimeout(() => setupNoButtonEscape(), 100);
}

// Handle Yes Button Click
function handleYes() {
  document.getElementById("dialog").classList.add("hidden");
  document.getElementById("success").classList.remove("hidden");
  createConfetti();
}

// Handle No Button - Makes it run away when mouse gets close
function setupNoButtonEscape() {
  const noBtn = document.getElementById("noBtn");
  
  document.addEventListener("mousemove", (e) => {
    const rect = noBtn.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
    
    const distance = Math.sqrt(
      Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
    );
    
    // If mouse is within 120px of button, move it away
    if (distance < 120) {
      const randomX = Math.random() * (window.innerWidth - 150);
      const randomY = Math.random() * (window.innerHeight - 100);
      
      noBtn.style.position = "fixed";
      noBtn.style.left = randomX + "px";
      noBtn.style.top = randomY + "px";
      noBtn.style.transition = "all 0.3s ease";
      
      // Add funny message occasionally
      if (Math.random() > 0.85) {
        addFunnyMessage();
      }
    }
  });
}

// Handle No Button Click (if user somehow manages to click it)
function runAwayNo() {
  const noBtn = document.getElementById("noBtn");
  const randomX = Math.random() * (window.innerWidth - 150);
  const randomY = Math.random() * (window.innerHeight - 100);
  
  noBtn.style.position = "fixed";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  noBtn.style.transition = "all 0.3s ease";
  
  if (Math.random() > 0.7) {
    addFunnyMessage();
  }
}

// Funny messages when trying to click No
function addFunnyMessage() {
  const messages = [
    "Oh come on! 😄",
    "You can't escape love! ❤️",
    "Nice try! 😉",
    "Getting close! 😘",
    "One more time... 💕",
    "You're just making it fun! 🎉",
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  // Remove old message if exists
  const oldMsg = document.querySelector(".funny-msg");
  if (oldMsg) oldMsg.remove();

  const msg = document.createElement("p");
  msg.classList.add("funny-msg");
  msg.textContent = randomMessage;
  msg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 1.5rem;
        color: #e74c3c;
        font-weight: bold;
        z-index: 999;
        animation: fadeOut 2s ease forwards;
    `;

  document.body.appendChild(msg);

  // Add animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes fadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
  document.head.appendChild(style);

  setTimeout(() => msg.remove(), 2000);
}

// Create confetti effect
function createConfetti() {
  const confettiContainer = document.getElementById("confetti");
  const colors = ["#e74c3c", "#f8b3a8", "#ff6b9d", "#667eea", "#764ba2"];

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: 1;
            animation: fall ${2 + Math.random() * 1}s linear forwards;
            z-index: 10;
        `;
    confettiContainer.appendChild(confetti);
  }

  // Add fall animation
  if (!document.querySelector("style[data-confetti]")) {
    const style = document.createElement("style");
    style.setAttribute("data-confetti", "true");
    style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Add hearts
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.textContent = "❤️";
    heart.style.cssText = `
            position: absolute;
            font-size: ${10 + Math.random() * 20}px;
            left: ${Math.random() * 100}%;
            top: -30px;
            opacity: 1;
            animation: fall ${2 + Math.random() * 1.5}s linear forwards;
            z-index: 10;
        `;
    confettiContainer.appendChild(heart);
  }
}
