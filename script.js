/* =========================================================
   Aura Gift Studio — Interactive Navigation & Carousel
   ========================================================= */

(function () {
  const CATEGORIES = {
    "gift-hampers": {
      emoji: "🎁",
      name: "Gift Hampers",
      subtitle: "Curated luxury hampers wrapped with signature care."
    },
    "soft-toys": {
      emoji: "🧸",
      name: "Soft Toys",
      subtitle: "Plush, heartwarming keepsakes crafted for every occasion."
    },
    "personalized-gifts": {
      emoji: "💝",
      name: "Personalized Gifts",
      subtitle: "Bespoke, custom-crafted gifts made uniquely theirs."
    },
    "flowers-plants": {
      emoji: "💐",
      name: "Flowers & Plants",
      subtitle: "Fresh blooms and lasting greenery to brighten any space."
    },
    "corporate-office-gifts": {
      emoji: "💼",
      name: "Corporate & Office Gifts",
      subtitle: "Employee gifts, client hampers, and thoughtful office accessories."
    },
    "romantic-gifts": {
      emoji: "❤️",
      name: "Romantic Gifts",
      subtitle: "Couple gifts, love hampers, and anniversary surprises."
    }
  };

  // Views
  const homeView = document.getElementById("homeView");
  const categoryView = document.getElementById("categoryView");
  const searchView = document.getElementById("searchView");
  const wishlistView = document.getElementById("wishlistView");

  // Category elements
  const categoryBreadcrumb = document.getElementById("categoryBreadcrumb");
  const categoryTitle = document.getElementById("categoryTitle");
  const categorySubtitle = document.getElementById("categorySubtitle");
  const categoryEmptyIcon = document.getElementById("categoryEmptyIcon");
  const categoryEmptyHeading = document.getElementById("categoryEmptyHeading");
  const categoryEmptyState = document.getElementById("categoryEmptyState");
  const giftHamperProducts = document.getElementById("giftHamperProducts");
  const softToyProducts = document.getElementById("softToyProducts");
  const personalizedGiftProducts = document.getElementById("personalizedGiftProducts");
  const flowersPlantsProducts = document.getElementById("flowersPlantsProducts");
  const corporateGiftProducts = document.getElementById("corporateGiftProducts");
  const romanticGiftProducts = document.getElementById("romanticGiftProducts");

  const NEW_CATEGORY_PRODUCTS = {
    "flowers-plants": {
      target: flowersPlantsProducts,
      products: [
        ["Classic Red Rose Bouquet", "A romantic bouquet of red roses with delicate white blooms.", "₹1,899", "assets/flowers-plants/flowers-plants-01.png"],
        ["Crimson Rose Wrap", "Red roses wrapped in an elegant black and gold finish.", "₹2,199", "assets/flowers-plants/flowers-plants-02.png"],
        ["Sunshine Sunflower Bouquet", "Bright sunflowers wrapped in warm natural paper.", "₹1,699", "assets/flowers-plants/flowers-plants-03.png"],
        ["White Garden Flower Hatbox", "A lush arrangement of white flowers and fresh greenery.", "₹2,499", "assets/flowers-plants/flowers-plants-04.png"],
        ["Blush Pink Flower Basket", "A charming basket of soft pink blooms for someone special.", "₹2,299", "assets/flowers-plants/flowers-plants-05.png"],
        ["Potted Green Plant Trio", "Easy-care indoor plants in decorative kraft wraps.", "₹1,499", "assets/flowers-plants/flowers-plants-06.png"],
        ["Congratulations Succulent Set", "A trio of succulents styled as a celebratory gift.", "₹1,299", "assets/flowers-plants/flowers-plants-07.png"],
        ["Decorative Succulent Collection", "Three pastel succulents in modern gift-ready pots.", "₹1,599", "assets/flowers-plants/flowers-plants-08.png"]
      ]
    },
    "corporate-office-gifts": {
      target: corporateGiftProducts,
      products: [
        ["Executive Pen Gift Box", "A polished pen presented in a refined presentation box.", "₹1,499", "assets/corporate-office-gifts/corporate-office-gifts-01.png"],
        ["Leather Notebook", "A classic leather-look notebook for work notes and ideas.", "₹1,699", "assets/corporate-office-gifts/corporate-office-gifts-02.png"],
        ["Insulated Travel Tumbler", "A sleek travel tumbler with a motivational message.", "₹1,299", "assets/corporate-office-gifts/corporate-office-gifts-03.png"],
        ["Desk Clock & Pen Set", "A smart desk accessory set for a polished workspace.", "₹2,199", "assets/corporate-office-gifts/corporate-office-gifts-04.png"],
        ["Best Employee Award", "A desk keepsake to recognize an outstanding teammate.", "₹1,899", "assets/corporate-office-gifts/corporate-office-gifts-05.png"],
        ["Corporate Gift Hamper", "A curated selection of premium office-friendly treats.", "₹2,499", "assets/corporate-office-gifts/corporate-office-gifts-06.png"],
        ["Office Plant Gift", "A cheerful potted plant to brighten a work desk.", "₹999", "assets/corporate-office-gifts/corporate-office-gifts-07.png"],
        ["Premium Gift Box", "A minimal black gift box finished with a golden bow.", "₹1,799", "assets/corporate-office-gifts/corporate-office-gifts-08.png"],
        ["Success Keychain", "A wooden-look keychain with an encouraging message.", "₹699", "assets/corporate-office-gifts/corporate-office-gifts-09.png"],
        ["Leather Card Holder", "A practical leather-look accessory for business cards.", "₹1,199", "assets/corporate-office-gifts/corporate-office-gifts-10.png"]
      ]
    },
    "romantic-gifts": {
      target: romanticGiftProducts,
      products: [
        ["Red Rose Bouquet", "A bouquet of red roses wrapped in a dramatic black ribbon.", "₹2,499", "assets/romantic-gifts/romantic-gifts-01.png"],
        ["Heart-Shaped Rose Hamper", "Red roses and chocolates arranged in a keepsake heart box.", "₹2,799", "assets/romantic-gifts/romantic-gifts-02.png"],
        ["I Love You Teddy", "A soft teddy bear holding a heart-shaped love message.", "₹1,499", "assets/romantic-gifts/romantic-gifts-03.png"],
        ["Couple Glow Lamp", "A warm ambient lamp celebrating a special connection.", "₹2,299", "assets/romantic-gifts/romantic-gifts-04.png"],
        ["Eternal Rose Dome", "A preserved-look rose displayed beneath a glass dome.", "₹1,899", "assets/romantic-gifts/romantic-gifts-05.png"],
        ["Love Heart Cushion", "A plush heart cushion for a thoughtful romantic surprise.", "₹999", "assets/romantic-gifts/romantic-gifts-06.png"],
        ["Couple Photo Frame", "A keepsake frame for a favorite moment together.", "₹1,599", "assets/romantic-gifts/romantic-gifts-07.png"],
        ["Romantic Chocolate Box", "A premium heart-shaped box filled with chocolates.", "₹1,799", "assets/romantic-gifts/romantic-gifts-08.png"],
        ["Love You Mug Set", "A matching pair of mugs for sharing a little love.", "₹1,299", "assets/romantic-gifts/romantic-gifts-09.png"],
        ["Together Forever Lamp", "A glowing keepsake lamp for celebrating your story.", "₹2,499", "assets/romantic-gifts/romantic-gifts-10.png"]
      ]
    }
  };

  Object.values(NEW_CATEGORY_PRODUCTS).forEach(({ target, products }) => {
    target.innerHTML = products.map(([name, description, price, photo]) => {
      const isLocalImage = photo.startsWith("assets/");
      const imageSrc = isLocalImage
        ? photo
        : `https://images.unsplash.com/${photo}?auto=format&amp;fit=crop&amp;w=900&amp;q=80`;
      return `
        <article class="product-card">
          <div class="product-image-wrap${isLocalImage ? " product-image-wrap-contained" : ""}">
            <img src="${imageSrc}" alt="${name}" loading="lazy" />
          </div>
          <div class="product-info">
            <span class="product-label">Curated Gift</span>
            <h3>${name}</h3>
            <p>${description}</p>
            <div class="product-footer">
              <strong>${price}</strong>
              <button type="button" aria-label="Add ${name} to cart">Add to Cart</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  });
  const SOFT_TOYS = [
    ["Golden Bow Teddy", "Classic teddy with a soft golden ribbon", "₹1,499"],
    ["Cuddle Animal Collection", "A sweet family of plush rabbits, bears and puppies", "₹3,299"],
    ["White Bear Flower Box", "A white teddy gift with flowers and chocolates", "₹2,499"],
    ["Pastel Teddy Quartet", "Four pastel bears with charming satin bows", "₹2,799"],
    ["Rainbow Teddy Family", "Pastel teddy family for little and grown-up smiles", "₹3,499"],
    ["Pink Character Bouquet", "A pink bouquet of adorable character plushies", "₹2,899"],
    ["Beary Sweet Roses", "White teddy with roses and chocolate treats", "₹2,599"],
    ["Pink Teddy Family", "An adorable five-piece pink teddy family", "₹3,799"],
    ["Sanrio Gift Basket", "Cute character plushies in three colorful baskets", "₹2,699"],
    ["Love Teddy Five Pack", "Pink, peach and cream teddy gift set", "₹3,299"],
    ["Blue and Pink Character Box", "Character plushies in a rosy gift box", "₹2,499"],
    ["Red Roses Teddy Box", "White teddy, red roses and golden chocolates", "₹3,899"]
  ];

  softToyProducts.innerHTML = SOFT_TOYS.map((toy, index) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="assets/soft-toys/soft-toy-${String(index + 1).padStart(2, "0")}.png" alt="${toy[0]}" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-label">Soft Toys</span>
        <h3>${toy[0]}</h3>
        <p>${toy[1]}</p>
        <div class="product-footer">
          <strong>${toy[2]}</strong>
          <button type="button" aria-label="Add ${toy[0]} to cart">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  const PERSONALIZED_GIFTS = [
    ["Wedding Photo Frame", "Personalized silver frame engraved for the couple", "₹1,899"],
    ["Anastasia & Christopher Box", "Custom photo keepsake box with floral details", "₹2,499"],
    ["Family Memory Cushion", "Four-photo cushion personalized with family names", "₹1,299"],
    ["Couple Photo Cushion", "Custom blue cushion featuring your favorite portrait", "₹1,099"],
    ["Custom Wedding Photo Album", "Personalized photo album set for wedding memories", "₹2,799"],
    ["Sabrina Birthday Cushion", "Custom birthday cushion with your chosen photo", "₹1,299"],
    ["Sanderson Family Cushion", "Four-photo family cushion for cozy keepsakes", "₹1,399"],
    ["Olivia & Bruno Wedding Box", "Personalized couple packaging with photo", "₹2,199"],
    ["Brian & Meghan Silver Frame", "Engraved crystal-style portrait frame", "₹1,699"],
    ["My Love Memory Album", "Personalized photo album gift set", "₹2,599"],
    ["Julia Kot Photography Box", "Custom USB and wedding photo presentation box", "₹2,899"],
    ["Jennifer Gold Keepsake Box", "Personalized gold gift box with elegant lettering", "₹1,999"]
  ];

  personalizedGiftProducts.innerHTML = PERSONALIZED_GIFTS.map((gift, index) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="assets/personalized-gifts/personalized-gift-${String(index + 1).padStart(2, "0")}.png" alt="${gift[0]}" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-label">Personalized Gift</span>
        <h3>${gift[0]}</h3>
        <p>${gift[1]}</p>
        <div class="product-footer">
          <strong>${gift[2]}</strong>
          <button type="button" aria-label="Add ${gift[0]} to cart">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  // Search elements
  const searchFormDesktop = document.getElementById("searchFormDesktop");
  const searchFormMobile = document.getElementById("searchFormMobile");
  const searchInputDesktop = document.getElementById("searchInputDesktop");
  const searchInputMobile = document.getElementById("searchInputMobile");
  const searchEmptyHeading = document.getElementById("searchEmptyHeading");

  // Cart drawer elements
  const cartBtn = document.getElementById("cartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const continueShoppingBtn = document.getElementById("continueShoppingBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");

  // Carousel elements
  const carousel = document.getElementById("heroCarousel");
  const track = document.getElementById("carouselTrack");
  const dots = document.querySelectorAll("#carouselDots .dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const totalSlides = dots.length;
  let currentSlide = 0;
  let autoPlayTimer = null;

  // View Switching
  function showOnly(targetView) {
    [homeView, categoryView, searchView, wishlistView].forEach((view) => {
      view.classList.toggle("hidden", view !== targetView);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showHome() {
    searchInputDesktop.value = "";
    searchInputMobile.value = "";
    showOnly(homeView);
  }

  function openCategory(slug) {
    const cat = CATEGORIES[slug];
    if (!cat) return;

    categoryBreadcrumb.textContent = cat.name;
    categoryTitle.textContent = `${cat.emoji} ${cat.name}`;
    categorySubtitle.textContent = cat.subtitle;
    categoryEmptyIcon.textContent = cat.emoji;
    categoryEmptyHeading.textContent = `No products yet in ${cat.name}`;
    const isGiftHamperCategory = slug === "gift-hampers";
    const isSoftToyCategory = slug === "soft-toys";
    const isPersonalizedGiftCategory = slug === "personalized-gifts";
    const newCategoryProducts = NEW_CATEGORY_PRODUCTS[slug];
    categoryEmptyState.classList.toggle("hidden", isGiftHamperCategory || isSoftToyCategory || isPersonalizedGiftCategory || Boolean(newCategoryProducts));
    giftHamperProducts.classList.toggle("hidden", !isGiftHamperCategory);
    softToyProducts.classList.toggle("hidden", !isSoftToyCategory);
    personalizedGiftProducts.classList.toggle("hidden", !isPersonalizedGiftCategory);
    flowersPlantsProducts.classList.toggle("hidden", slug !== "flowers-plants");
    corporateGiftProducts.classList.toggle("hidden", slug !== "corporate-office-gifts");
    romanticGiftProducts.classList.toggle("hidden", slug !== "romantic-gifts");

    showOnly(categoryView);
  }

  function handleSearch(query) {
    const cleaned = query.trim();
    if (!cleaned) {
      showHome();
      return;
    }
    searchEmptyHeading.textContent = `No results found for "${cleaned}"`;
    showOnly(searchView);
  }

  // Brand & Back Buttons
  document.getElementById("brandLogo").addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
  });

  [
    "categoryBackBtn",
    "categoryEmptyBackBtn",
    "searchBackBtn",
    "searchEmptyBackBtn",
    "wishlistBackBtn",
    "wishlistEmptyBackBtn"
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", showHome);
  });

  // Category Triggers (Cards, Banner CTAs, Switcher Pills)
  document.querySelectorAll("[data-open-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCategory(btn.dataset.openCategory);
    });
  });

  // Wishlist Trigger
  document.getElementById("wishlistBtn").addEventListener("click", () => {
    showOnly(wishlistView);
  });

  // Search Forms
  searchFormDesktop.addEventListener("submit", (e) => {
    e.preventDefault();
    searchInputMobile.value = searchInputDesktop.value;
    handleSearch(searchInputDesktop.value);
  });

  searchFormMobile.addEventListener("submit", (e) => {
    e.preventDefault();
    searchInputDesktop.value = searchInputMobile.value;
    handleSearch(searchInputMobile.value);
  });

  // Cart Drawer
  function openCart() {
    cartBackdrop.classList.remove("hidden");
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartBackdrop.classList.add("hidden");
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  cartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  continueShoppingBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cartDrawer.classList.contains("open")) {
      closeCart();
    }
  });

  // 5-Slide Hero Carousel
  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentSlide);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4500);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  prevBtn.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    startAutoPlay();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    startAutoPlay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
      startAutoPlay();
    });
  });

  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  // Mobile Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;

  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoPlay();
  }, { passive: true });

  carousel.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    }
    startAutoPlay();
  }, { passive: true });

  startAutoPlay();
})();
