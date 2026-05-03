const usernameInput = document.getElementById("username");
const stageInput = document.getElementById("stage");
const roleInput = document.getElementById("role");

const cardName = document.getElementById("cardName");
const cardStage = document.getElementById("cardStage");
const cardRole = document.getElementById("cardRole");
const cardScore = document.getElementById("cardScore");
const stageIcon = document.getElementById("stageIcon");
const scoreBar = document.getElementById("scoreBar");
const scorePercent = document.getElementById("scorePercent");

const roleLevels = {
  "Community Catalyst": 5,
  "Trend Seeker": 10,
  "Lore Weaver": 15,
  "Art Conjurer": 20,
  "Creative Builder": 25,
  "Market Analyst": 30,
  "Alpha Giver": 35,
};

const stageData = {
  Dormant: {
    icon: "💎",
    baseScore: 55,
  },
  Awakened: {
    icon: "🔥",
    baseScore: 82,
  },
  Ascended: {
    icon: "👑",
    baseScore: 96,
  },
};

function generateIdentity() {
  const username = usernameInput.value.trim() || "SolFlux Member";
  const stage = stageInput.value;
  const role = roleInput.value;

  const baseScore = stageData[stage].baseScore;
  const roleBonus = Math.round(roleLevels[role] / 5);
  const finalScore = Math.min(100, baseScore + roleBonus);

  cardName.textContent = username;
  cardStage.textContent = `${stage} Stage`;
  cardRole.textContent = role;
  cardScore.textContent = `${finalScore}/100`;
  stageIcon.textContent = stageData[stage].icon;
  scoreBar.style.width = `${finalScore}%`;
  scorePercent.textContent = `${finalScore}%`;

  document.querySelector(".identity-card").classList.remove("pulse");
  void document.querySelector(".identity-card").offsetWidth;
  document.querySelector(".identity-card").classList.add("pulse");
}

usernameInput.addEventListener("input", generateIdentity);
stageInput.addEventListener("change", generateIdentity);
roleInput.addEventListener("change", generateIdentity);

const revealElements = document.querySelectorAll(
  ".section-title, .stage-card, .utility-card, .glass-card, .identity-card, .forge-form"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", () => {
  generateIdentity();
  revealOnScroll();
});