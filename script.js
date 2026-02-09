const result = document.getElementById("result");
const title = document.getElementById("title");
const typing = document.getElementById("typing");
const blast = document.getElementById("blast");
const buttons = document.querySelectorAll(".choices button");

let typingInterval;

const messages = {
  dark: {
    title: "🍫 Dark Chocolate Ammu",
    emoji: "🍫",
    text: `Ammu, you are like dark chocolate -
thoda intense, thoda dramatic,
full Bollywood heroine energy 🎬✨

Log kehte hain dark chocolate sabko pasand nahi hoti
par jo samajh jaaye woh lifetime fan ban jaata hai 😌💖`
  },
  milk: {
    title: "🍬 Milk Chocolate Ammu",
    emoji: "🍬",
    text: `Ammu, you are pure milk chocolate vibes -
sweet, comforting, and impossible to ignore 🥰🍫

Ekdum Bollywood rom-com wali feeling
jab tum screen pe aati ho
background mein automatically music bajne lagta hai 🎶😄`
  },
  white: {
    title: "🍦 White Chocolate Ammu",
    emoji: "🍦",
    text: `Ammu, you are white chocolate -
different, playful, and slightly filmy 😜✨

Rules follow karna? Nah.
Tum toh apni hi movie ki lead ho
jisme sab log bas tumhari entry ka wait karte hain 💃🎥`
  }
};

function selectChocolate(type) {
  clearInterval(typingInterval);
  typing.innerText = "";
  title.innerText = messages[type].title;
  result.classList.remove("hidden");

  buttons.forEach(btn => btn.disabled = true);

  typeText(messages[type].text);
  chocolateBlast(messages[type].emoji);
}

function typeText(text) {
  let i = 0;
  typingInterval = setInterval(() => {
    typing.innerText += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(typingInterval);
      buttons.forEach(btn => btn.disabled = false);
    }
  }, 40);
}

function chocolateBlast(emoji) {
  for (let i = 0; i < 25; i++) {
    const c = document.createElement("div");
    c.className = "choco";
    c.innerText = emoji;
    c.style.left = Math.random() * 100 + "vw";
    c.style.top = Math.random() * 100 + "vh";
    blast.appendChild(c);
    setTimeout(() => c.remove(), 2000);
  }
}
