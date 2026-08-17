const iconToggel = document.getElementById("toggle");
const navLinks = document.getElementById("nav-links");
iconToggel.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
console.log(iconToggel);

const accountData = {
  basic: {
    badge: "Basic Account",
    title: "Pocket Champs Basic Account",
    subtitle: "A great choice for players looking for a ready-to-play Pocket Champs account.",
    price: "$29.99",
    features: [
      "Unlock All Items",
      "Unlock All Gadgets",
      "Unlock All Shapes",
      "Unlock All Emojis",
      "Unlock All Coachicons",
      "Unlock All Cups",
      "Unlock All Abilities",
      "Unlock All Events",
      "Google Play Login",
      "Facebook Login"
    ],
    benefits: [
      "Priority customer support"
    ]
  },

  sultan: {
    badge: "Sultan Account",
    title: "Pocket Champs Sultan Account",
    subtitle: "The ultimate Pocket Champs experience with extensive unlocks and lifetime benefits.",
    price: "$120",
    features: [
      "Unlock All Items",
      "Unlock All Gadgets",
      "Unlock All Shapes",
      "Unlock All Emojis",
      "Unlock All Coachicons",
      "Unlock All Cups",
      "Unlock All Abilities",
      "Unlock All Events",
      "Unlock VIP Locker Access",
      "Money In Large Amounts",
      "Gems In Large Amounts",
      "Gold In Large Amounts",
      "Tickets In Large Amounts",
      "Google Play Login",
      "Facebook Login",
      "Ads Removed",
      "No Ban",
      "And Much More"
    ],
    benefits: [
      "One-time payment",
      "Lifetime Sultan Account access",
      "Future eligible Gadgets included",
      "Future eligible Shapes included",
      "Future eligible Emojis included",
      "Future eligible Coach Icons included",
      "Future eligible Items included",
      "Eligible future content at no additional cost",
      "Priority customer support",
      "Priority customer service"
    ]
  }
};

let selectedAccount = null;

function openAccountModal(accountType) {
  const account = accountData[accountType];

  if (!account) {
    return;
  }

  selectedAccount = accountType;

  document.getElementById("modalBadge").textContent = account.badge;
  document.getElementById("modalTitle").textContent = account.title;
  document.getElementById("modalSubtitle").textContent = account.subtitle;
  document.getElementById("modalPrice").textContent = account.price;

  document.getElementById("modalFeatures").innerHTML =
    account.features
      .map(
        feature => `
          <div class="feature-item">
            <i class="fa-solid fa-circle-check"></i>
            <span>${feature}</span>
          </div>
        `
      )
      .join("");

  document.getElementById("modalBenefits").innerHTML =
    account.benefits
      .map(
        benefit => `
          <div class="benefit-item">
            <i class="fa-solid fa-check"></i>
            <span>${benefit}</span>
          </div>
        `
      )
      .join("");

  document.getElementById("accountModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeAccountModal() {
  document.getElementById("accountModal").classList.remove("active");
  document.body.style.overflow = "";
}

function continuePurchase() {
  if (!selectedAccount) {
    return;
  }

  window.location.href = "./shop.html";
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAccountModal();
  }
});