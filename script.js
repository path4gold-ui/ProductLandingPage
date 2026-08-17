const productPricing = {
  bottle: 18000,
  normalPack: 117000,
  normalPackQuantity: 7,
  promoPack: 135000,
  promoPackQuantity: 9
};

// Replace this placeholder with your business WhatsApp number, including country code and no + sign.
const whatsappNumber = "2347031965278";

const formatNaira = (amount) => new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
}).format(amount);

const orderOptions = {
  bottle: {
    price: productPricing.bottle,
    quantity: "1 bottle",
    message: () => `Hello, I would like to order 1 Bottle of Jigsimur at ${formatNaira(productPricing.bottle)}.`
  },
  "normal-pack": {
    price: productPricing.normalPack,
    quantity: `${productPricing.normalPackQuantity} bottles`,
    message: () => `Hello, I would like to order the Normal Pack of ${productPricing.normalPackQuantity} bottles at ${formatNaira(productPricing.normalPack)}.`
  },
  "promo-pack": {
    price: productPricing.promoPack,
    quantity: `${productPricing.promoPackQuantity} bottles`,
    message: () => `Hello, I would like to order the Promo Pack of ${productPricing.promoPackQuantity} bottles at ${formatNaira(productPricing.promoPack)}.`
  },
  "general-inquiry": {
    message: () => "Hello, I would like to know more about Jigsimur and the available options."
  }
};

document.querySelectorAll("[data-price]").forEach((element) => {
  const option = orderOptions[element.dataset.price];

  if (option) {
    element.textContent = formatNaira(option.price);
  }
});

document.querySelectorAll("[data-quantity]").forEach((element) => {
  const option = orderOptions[element.dataset.quantity];

  if (option) {
    element.textContent = option.quantity;
  }
});

document.querySelectorAll("[data-faq-price]").forEach((element) => {
  const option = orderOptions[element.dataset.faqPrice];

  if (option) {
    element.textContent = formatNaira(option.price);
  }
});

document.querySelectorAll("[data-faq-value]").forEach((element) => {
  const value = productPricing[element.dataset.faqValue];

  if (value !== undefined) {
    element.textContent = value;
  }
});

document.querySelectorAll("[data-order-option]").forEach((button) => {
  const option = orderOptions[button.dataset.orderOption];

  button.addEventListener("click", (event) => {
    event.preventDefault();

    if (!option || whatsappNumber === "YOUR_WHATSAPP_NUMBER") {
      window.alert("Please replace YOUR_WHATSAPP_NUMBER in script.js with your business WhatsApp number.");
      return;
    }

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(option.message())}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
});

const finalCtaOrderButton = document.querySelector(".final-cta-order-button");

if (finalCtaOrderButton) {
  finalCtaOrderButton.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  });
}

document.querySelectorAll('a[href="#order"]').forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  });
});

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = document.getElementById(question.getAttribute("aria-controls"));
    const isExpanded = question.getAttribute("aria-expanded") === "true";

    faqQuestions.forEach((otherQuestion) => {
      const otherAnswer = document.getElementById(otherQuestion.getAttribute("aria-controls"));

      otherQuestion.setAttribute("aria-expanded", "false");
      otherAnswer.hidden = true;
    });

    if (!isExpanded) {
      question.setAttribute("aria-expanded", "true");
      answer.hidden = false;
    }
  });
});

// Mobile menu: show or hide navigation links on small screens.
const menuButton = document.querySelector(".menu-button");
const mainNavigation = document.querySelector(".main-nav");

if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = mainNavigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.querySelector(".menu-button-text").textContent = menuIsOpen ? "Close" : "Menu";
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.querySelector(".menu-button-text").textContent = "Menu";
    });
  });
}

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
  backToTopButton.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  });
}
