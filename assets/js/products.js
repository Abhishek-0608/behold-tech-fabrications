
(() => {
  "use strict";

  // =====================================================
  // 1. BTF PRODUCT IMAGE PATHS
  // All images are stored inside assets/images/
  // =====================================================

  const productImages = {
    // Filling & Packaging
    automaticLiquidFilling: "assets/images/Automatic Liquid Filling Machine.jpeg",
    powderFilling: "assets/images/Powder Filling Machine.jpeg",
    semiAutomaticFilling: "assets/images/Semi-Automatic Filling Machine.jpeg",
    pasteCreamFilling: "assets/images/Paste & Cream Filling Machine.jpeg",

    // Tablet Counting
    automaticTabletCounting: "assets/images/automaticTabletCounting.jpeg",
    semiAutomaticTabletCounting: "assets/images/Semi-Automatic Tablet Counting Machine.jpeg",

    // Conveyor Systems
    flatBeltConveyor: "assets/images/Flat Belt Conveyor.jpeg",
    rollerConveyor: "assets/images/Roller Conveyor.jpeg",
    inclinedBeltConveyor: "assets/images/Inclined Belt Conveyor.jpeg",
    modularBeltConveyor: "assets/images/Modular Belt Conveyor.jpeg",
    screwConveyor: "assets/images/Screw Conveyor.jpeg",
    telescopicConveyor: "assets/images/Telescopic Conveyor.jpeg",

    // Food Processing
    fatMeltingMachine: "assets/images/Fat Melting Machine.jpeg",
    chocolateMeltingMachine: "assets/images/Chocolate Melting Machine.jpeg",
    heatedHoldingTank: "assets/images/Heated Holding Tank.jpeg"
  };


  // =====================================================
  // 2. PRODUCT CATEGORIES AND PRODUCT INFORMATION
  // =====================================================

  const categories = [

    // FILLING & PACKAGING — 4 PRODUCTS
    {
      id: "filling",
      number: "01",
      title: "Filling & Packaging Machines",
      intro: "Equipment for controlled filling and packaging workflows.",

      products: [
        {
          name: "Automatic Liquid Filling Machine",
          image: productImages.automaticLiquidFilling,
          desc: "An automated filling solution for liquid products, designed around repeatable filling operations and the needs of a bottling line.",
          features: [
            "Automated filling workflow",
            "Designed for packaging integration",
            "Configurable filling arrangement"
          ],
          applications: [
            "Liquid product packaging",
            "Bottle filling lines",
            "Production facilities"
          ],
          process: "Containers are presented to the filling station, filled according to the confirmed machine setup and moved onward for the next packaging step."
        },

        {
          name: "Powder Filling Machine",
          image: productImages.powderFilling,
          desc: "A filling solution intended for powdered products, with configuration based on product characteristics and pack requirements.",
          features: [
            "Designed for powder dosing",
            "Configurable pack format",
            "Packaging workflow integration"
          ],
          applications: [
            "Powder product packaging",
            "Food and ingredient processing",
            "Industrial powder filling"
          ],
          process: "Powder is fed to the dosing arrangement and dispensed into the selected container or pack format."
        },

        {
          name: "Semi-Automatic Filling Machine",
          image: productImages.semiAutomaticFilling,
          desc: "A practical filling option where an operator participates in the filling cycle while the machine supports consistent operation.",
          features: [
            "Operator-assisted workflow",
            "Flexible setup",
            "Suitable for selected production volumes"
          ],
          applications: [
            "Small production lines",
            "Batch filling operations",
            "Packaging workstations"
          ],
          process: "An operator positions the container and initiates the filling cycle. The machine performs the configured fill operation."
        },

        {
          name: "Paste & Cream Filling Machine",
          image: productImages.pasteCreamFilling,
          desc: "A filling solution for thicker products such as pastes and creams, with dosing configuration confirmed for the application.",
          features: [
            "Designed for viscous products",
            "Application-based dosing arrangement",
            "Product-contact configuration confirmed on enquiry"
          ],
          applications: [
            "Cream and paste packaging",
            "Food production",
            "Cosmetic production"
          ],
          process: "The product is supplied to the filling mechanism and dispensed into the selected pack."
        }
      ]
    },


    // TABLET COUNTING — 2 PRODUCTS
    {
      id: "counting",
      number: "02",
      title: "Tablet Counting Machines",
      intro: "Counting equipment for tablet and capsule packaging applications.",

      products: [
        {
          name: "Automatic Tablet Counting Machine",
          image: productImages.automaticTabletCounting,
          desc: "An automatic counting solution designed to support tablet and capsule feeding into packaging containers.",
          features: [
            "Automatic counting workflow",
            "Tablet and capsule handling",
            "Packaging line integration"
          ],
          applications: [
            "Pharmaceutical packaging",
            "Nutraceutical packaging",
            "Tablet and capsule bottling"
          ],
          process: "Tablets or capsules are fed through the counting arrangement and dispensed into containers according to the confirmed configuration."
        },

        {
          name: "Semi-Automatic Tablet Counting Machine",
          image: productImages.semiAutomaticTabletCounting,
          desc: "An operator-assisted counting option for selected packaging workflows and production requirements.",
          features: [
            "Operator-assisted operation",
            "Compact workflow option",
            "Application-based configuration"
          ],
          applications: [
            "Small-batch packaging",
            "Tablet and capsule counting",
            "Packaging workstations"
          ],
          process: "The operator presents the container and starts the counting cycle. The machine counts and dispenses the selected quantity."
        }
      ]
    },


    // CONVEYOR SYSTEMS — 6 PRODUCTS
    {
      id: "conveyor",
      number: "03",
      title: "Conveyor Systems",
      intro: "Material movement solutions for transferring products between process stages.",

      products: [
        {
          name: "Flat Belt Conveyor",
          image: productImages.flatBeltConveyor,
          desc: "A belt-based conveying solution for moving products along a production or packaging line.",
          features: [
            "Continuous belt conveying",
            "Flexible frame configuration",
            "Connects production stations"
          ],
          applications: [
            "Packaging lines",
            "Assembly areas",
            "Product transfer"
          ],
          process: "Products are placed on the moving belt and transported along the conveyor path to the next workstation."
        },

        {
          name: "Roller Conveyor",
          image: productImages.rollerConveyor,
          desc: "A roller-based transfer solution for moving suitable products or packages along a defined path.",
          features: [
            "Roller-based product movement",
            "Configurable handling arrangement",
            "Transfer and accumulation layouts"
          ],
          applications: [
            "Carton handling",
            "Warehouse transfer",
            "Production lines"
          ],
          process: "Packages move over the roller bed by gravity or a powered arrangement, depending on the design."
        },

        {
          name: "Inclined Belt Conveyor",
          image: productImages.inclinedBeltConveyor,
          desc: "An inclined conveying arrangement for transferring products between different working heights.",
          features: [
            "Inclined product transfer",
            "Product-specific belt selection",
            "Space-efficient layout"
          ],
          applications: [
            "Elevated equipment feeding",
            "Production height transitions",
            "Packaging areas"
          ],
          process: "The belt carries products along an angled path from one level to another."
        },

        {
          name: "Modular Belt Conveyor",
          image: productImages.modularBeltConveyor,
          desc: "A conveyor using interlocking modular belt segments for selected product handling and line layouts.",
          features: [
            "Modular belt construction",
            "Flexible layout",
            "Application-based belt material"
          ],
          applications: [
            "Food operations",
            "Packaging operations",
            "Production line integration"
          ],
          process: "Products travel on the modular belt as it moves around the conveyor frame."
        },

        {
          name: "Screw Conveyor",
          image: productImages.screwConveyor,
          desc: "A conveying arrangement that uses a rotating screw element to move suitable bulk materials.",
          features: [
            "Screw-based material movement",
            "Enclosed or open arrangement",
            "Material-specific configuration"
          ],
          applications: [
            "Powder transfer",
            "Ingredient handling",
            "Bulk material movement"
          ],
          process: "A rotating helical screw advances suitable bulk material along the conveyor housing toward the discharge point."
        },

        {
          name: "Telescopic Conveyor",
          image: productImages.telescopicConveyor,
          desc: "An extendable conveyor arrangement intended to bring the conveying point closer to loading or unloading operations.",
          features: [
            "Extendable conveying reach",
            "Loading and unloading access",
            "Site-specific configuration"
          ],
          applications: [
            "Vehicle loading",
            "Dispatch areas",
            "Package handling"
          ],
          process: "The conveyor section extends toward the loading or unloading point to reduce manual carrying distance."
        }
      ]
    },


    // FOOD PROCESSING — 3 PRODUCTS
    {
      id: "food",
      number: "04",
      title: "Fat & Chocolate Processing Machines",
      intro: "Heating and holding equipment for fats, chocolate and related ingredients.",

      products: [
        {
          name: "Fat Melting Machine",
          image: productImages.fatMeltingMachine,
          desc: "A heating and melting solution for fats, configured around the material and process requirement.",
          features: [
            "Controlled melting workflow",
            "Application-based heating arrangement",
            "Capacity confirmed on enquiry"
          ],
          applications: [
            "Food processing",
            "Fat preparation",
            "Ingredient processing"
          ],
          process: "The material is loaded into the vessel and heated using the selected arrangement until it reaches the required process condition."
        },

        {
          name: "Chocolate Melting Machine",
          image: productImages.chocolateMeltingMachine,
          desc: "A melting solution for chocolate processing, with temperature control and vessel configuration confirmed for the intended use.",
          features: [
            "Chocolate melting application",
            "Heating and control arrangement",
            "Downstream process integration"
          ],
          applications: [
            "Chocolate processing",
            "Confectionery production",
            "Food manufacturing"
          ],
          process: "Chocolate is heated in the vessel and mixed or circulated as required by the confirmed machine design."
        },

        {
          name: "Heated Holding Tank",
          image: productImages.heatedHoldingTank,
          desc: "A heated vessel intended to maintain process material in a suitable condition before it is transferred or used.",
          features: [
            "Heated holding application",
            "Material-specific vessel configuration",
            "Customised outlet arrangement"
          ],
          applications: [
            "Food ingredient holding",
            "Liquid process materials",
            "Production line buffering"
          ],
          process: "Material is held in the vessel while the configured heating arrangement helps maintain the required process condition."
        }
      ]
    }

  ];


  // =====================================================
  // 3. CATEGORY HERO IMAGES
  // =====================================================

  const categoryImages = {
    conveyor: productImages.flatBeltConveyor,
    counting: productImages.automaticTabletCounting,
    filling: productImages.automaticLiquidFilling,
    food: productImages.fatMeltingMachine
  };


  // =====================================================
  // 4. HERO SLIDES
  // =====================================================

  const heroSlides = [
    {
      image: categoryImages.conveyor,
      kicker: "ENGINEERING • MOVEMENT • PRECISION",
      title: "Conveyor<br><em>Systems.</em>",
      desc: "Intelligent conveying solutions designed to keep products moving smoothly through every stage of your production process.",
      enquiry: "Conveyor Systems"
    },
    {
      image: categoryImages.counting,
      kicker: "ENGINEERING • ACCURACY • CONTROL",
      title: "Tablet Counting<br><em>Machines.</em>",
      desc: "Counting and feeding equipment designed for tablet and capsule packaging operations.",
      enquiry: "Tablet Counting Machines"
    },
    {
      image: categoryImages.filling,
      kicker: "ENGINEERING • FILLING • CONSISTENCY",
      title: "Filling<br><em>Machinery.</em>",
      desc: "Filling solutions designed around the product, container and packaging workflow.",
      enquiry: "Filling & Packaging Machines"
    },
    {
      image: categoryImages.food,
      kicker: "ENGINEERING • HEATING • PROCESSING",
      title: "Food Processing<br><em>Machines.</em>",
      desc: "Melting and holding equipment for fats, chocolate and ingredients used in food production.",
      enquiry: "Fat & Chocolate Processing Machines"
    }
  ];


  // =====================================================
  // 5. GET PAGE ELEMENTS
  // =====================================================

  const sections = document.getElementById("product-sections");
  const detail = document.getElementById("product-detail");
  const backdrop = document.getElementById("detail-backdrop");
  const closeButton = document.getElementById("detail-close");

  if (!sections || !detail || !backdrop || !closeButton) {
    console.error("BTF Products: Required HTML elements are missing.");
    return;
  }

  let lastFocused = null;


  // =====================================================
  // 6. SAFE HTML TEXT
  // =====================================================

  const escapeHtml = value =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));


  // =====================================================
  // 7. GENERATE ALL 15 PRODUCT CARDS
  // =====================================================

  sections.innerHTML = categories.map(category => `
    <section class="product-category" id="${category.id}-range">

      <div class="category-heading">
        <div>
          <div class="category-index">
            ${category.number} / BTF CATEGORY
          </div>
          <h2>${escapeHtml(category.title)}</h2>
        </div>

        <p>${escapeHtml(category.intro)}</p>
      </div>

      <div class="product-grid">

        ${category.products.map((product, index) => `
          <article
            class="catalogue-card"
            role="button"
            tabindex="0"
            data-category="${category.id}"
            data-index="${index}"
            aria-label="View ${escapeHtml(product.name)} details">

            <div class="card-image">
              <img
                src="${product.image}"
                alt="${escapeHtml(product.name)}"
                loading="lazy"
                onerror="this.classList.add('image-missing')">
            </div>

            <div class="card-meta">
              <span>
                ${category.number} /
                ${String(index + 1).padStart(2, "0")}
              </span>
              <b>↗</b>
            </div>

            <h3>${escapeHtml(product.name)}</h3>

            <p>${escapeHtml(product.desc)}</p>

            <div class="card-open">
              <span>Explore product details</span>
              <span>↗</span>
            </div>

          </article>
        `).join("")}

      </div>
    </section>
  `).join("");


/* ==========================================
   BTF - SMOOTH CONTINUOUS PRODUCT DECK
========================================== */

function initBTFProductDeck() {

    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    // Prevent mobile browser address-bar resizing
// from repeatedly recalculating pinned sections.
ScrollTrigger.config({
    ignoreMobileResize: true
});

    const sections = document.getElementById("product-sections");

    if (!sections || sections.querySelector(".btf-deck-stage")) return;

    const originalCards = Array.from(
        sections.querySelectorAll(".catalogue-card")
    );

    if (!originalCards.length) return;

    const total = originalCards.length;

    // Create unified stage
    const stage = document.createElement("div");
    stage.className = "btf-deck-stage";

    stage.innerHTML = `
        <div class="btf-deck-watermark">
            <span>BEHOLD TECH</span>
            <span>FABRICATIONS</span>
        </div>

        <div class="btf-deck-label">
            BTF / ENGINEERED COLLECTION
        </div>

        <div class="btf-deck-counter">01 / ${total}</div>

        <div class="btf-deck-cards"></div>

        <div class="btf-deck-info">
            <div class="btf-deck-number">PRODUCT 01</div>
            <h2 class="btf-deck-title"></h2>
            <p class="btf-deck-description"></p>
        </div>
    `;

    sections.classList.add("btf-deck-original");
    sections.appendChild(stage);

    const deck = stage.querySelector(".btf-deck-cards");
    const title = stage.querySelector(".btf-deck-title");
    const description = stage.querySelector(".btf-deck-description");
    const number = stage.querySelector(".btf-deck-number");
    const counter = stage.querySelector(".btf-deck-counter");

    // Clone all 15 products into one deck
    const cards = originalCards.map(original => {

        const card = original.cloneNode(true);

        card.classList.add("btf-deck-card");
        card.setAttribute("tabindex", "0");

        deck.appendChild(card);

        // Preserve product popup functionality
        const activate = () => {
            openDetails(
                card.dataset.category,
                Number(card.dataset.index),
                card
            );
        };

        card.addEventListener("click", activate);

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activate();
            }
        });

        return card;
    });

    // Update lower-left product information

let activeProductIndex = -1;

function updateInfo(index) {

    if (activeProductIndex !== index) {

        if (activeProductIndex >= 0) {
            cards[activeProductIndex].classList.remove("is-active");
        }

        cards[index].classList.add("is-active");
        activeProductIndex = index;
    }

    const card = cards[index];

    const newTitle = card.querySelector("h3")?.textContent || "";
    const newDescription = card.querySelector("p")?.textContent || "";

    if (title.textContent !== newTitle) {

        gsap.to([number, title, description], {
            opacity: 0,
            y: 8,
            duration: 0.16,
            onComplete: () => {

                number.textContent =
                    "PRODUCT " + String(index + 1).padStart(2, "0");

                title.textContent = newTitle;
                description.textContent = newDescription;

                counter.textContent =
                    String(index + 1).padStart(2, "0") +
                    " / " + total;

                gsap.to([number, title, description], {
                    opacity: 1,
                    y: 0,
                    duration: 0.28,
                    stagger: 0.035,
                    ease: "power2.out"
                });
            }
        });
    }
}

    // Compact layered stack positions
    function stackPosition(depth, index) {

        const mobile = window.innerWidth <= 768;
        const direction = index % 2 === 0 ? -1 : 1;

        return {
            x: direction * Math.min(
                depth * (mobile ? 7 : 13),
                mobile ? 20 : 45
            ),

            y: Math.min(
                depth * (mobile ? 5 : 8),
                mobile ? 15 : 28
            ),

            rotation: direction * Math.min(
                depth * (mobile ? 0.35 : 0.55),
                mobile ? 1.2 : 3
            ),

            scale: 1 - Math.min(depth * 0.014, 0.10),

            opacity: Math.max(0.72, 1 - depth * 0.018)
        };
    }

    // Set initial positions
    cards.forEach((card, index) => {

        gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x: index === 0 ? 0 : () => window.innerWidth * 1.1,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: index === 0 ? 1 : 1,
            zIndex: index === 0 ? total + 10 : index
        });

    });

    updateInfo(0);

    // Single timeline for all products
    const timeline = gsap.timeline({

        
scrollTrigger: {
    id: "btf-product-deck",
    trigger: stage,
    start: "top top",

    end: () => "+=" + (total - 1) *
        window.innerHeight *
        (window.innerWidth <= 768 ? 0.85 : 0.65),

    pin: true,
    pinSpacing: true,

   scrub: 0.5,  

    anticipatePin: 1,
    invalidateOnRefresh: true,

    onUpdate: self => {
        const index = Math.min(
            total - 1,
            Math.floor(self.progress * (total - 1) + 0.15)
        );

        updateInfo(index);
    }
}

    });

    // Bring each next product smoothly to the front
    for (let i = 1; i < total; i++) {

        const position = timeline.duration();

        // Move older cards into a compact stack
        for (let j = 0; j < i; j++) {

            const depth = i - j;
            const previous = cards[j];
            const stack = stackPosition(depth, j);

            timeline.set(previous, {
                zIndex: total - depth
            }, position);

            timeline.to(previous, {
                x: stack.x,
                y: stack.y,
                scale: stack.scale,
                rotation: stack.rotation,
                opacity: stack.opacity,
                duration: 1,
                ease: "none"
            }, position);
        }

        // Bring next card to the foreground
        const next = cards[i];

        timeline.set(next, {
            zIndex: total + 20
        }, position);

        timeline.fromTo(next, {

            xPercent: -50,
            yPercent: -50,
            x: () => window.innerWidth * 1.1,
            y: 0,
            scale: 0.96,
            rotation: 2,
            opacity: 1

        }, {

            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.inOut"

        }, position);
    }

    ScrollTrigger.refresh();
}

window.addEventListener("load", initBTFProductDeck);



  // =====================================================
  // 8. PRODUCT DETAIL POPUP
  // =====================================================

  function openDetails(categoryId, index, trigger) {

    const category = categories.find(item => item.id === categoryId);
    const product = category?.products[index];

    if (!product) return;

    lastFocused = trigger || document.activeElement;

    const image = product.image;

    document.getElementById("detail-image").src = image;
    document.getElementById("detail-gallery-image").src = image;

    document.getElementById("detail-image").alt = product.name;
    document.getElementById("detail-gallery-image").alt = product.name;

    document.getElementById("detail-category").innerHTML =
      `<span></span> ${escapeHtml(category.title.toUpperCase())}`;

    document.getElementById("detail-title").textContent = product.name;

    document.getElementById("detail-description").textContent = product.desc;

    document.getElementById("detail-features").innerHTML =
      product.features.map(item =>
        `<li>${escapeHtml(item)}</li>`
      ).join("");

    document.getElementById("detail-applications").innerHTML =
      product.applications.map(item =>
        `<li>${escapeHtml(item)}</li>`
      ).join("");

    document.getElementById("detail-process").textContent = product.process;

    document.getElementById("detail-enquire").href =
      `contact.html?product=${encodeURIComponent(product.name)}`;

    detail.classList.add("open");
    backdrop.classList.add("open");

    detail.setAttribute("aria-hidden", "false");

    document.body.classList.add("product-detail-open");
    document.body.style.overflow = "hidden";

    closeButton.focus();

    // Optional GSAP popup animation
    if (window.gsap) {
      gsap.fromTo(
        detail.querySelector(".detail-shell"),
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
  }


  // =====================================================
  // 9. CLOSE PRODUCT POPUP
  // =====================================================

  function closeDetails() {

    detail.classList.remove("open");
    backdrop.classList.remove("open");

    detail.setAttribute("aria-hidden", "true");

    document.body.classList.remove("product-detail-open");
    document.body.style.overflow = "";

    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }


  // =====================================================
  // 10. PRODUCT CARD CLICK AND KEYBOARD INTERACTION
  // =====================================================

  sections.querySelectorAll(".catalogue-card").forEach(card => {

    const activate = () => {
      openDetails(
        card.dataset.category,
        Number(card.dataset.index),
        card
      );
    };

    card.addEventListener("click", activate);

    card.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }

    });

  });


  closeButton.addEventListener("click", closeDetails);
  backdrop.addEventListener("click", closeDetails);

  document.addEventListener("keydown", event => {

    if (
      event.key === "Escape" &&
      detail.classList.contains("open")
    ) {
      closeDetails();
    }

  });


  // =====================================================
  // 11. CATEGORY HERO TAB SWITCHING
  // =====================================================

  const tabs = [...document.querySelectorAll(".product-tab")];
  const heroImage = document.getElementById("product-image");

  tabs.forEach((tab, index) => {

    tab.addEventListener("click", () => {

      const slide = heroSlides[index];

      if (!slide) return;

      tabs.forEach((item, i) => {
        item.classList.toggle("active", i === index);
        item.setAttribute("aria-selected", String(i === index));
      });

      if (heroImage) {

        heroImage.classList.add("changing");

        const preload = new Image();

        preload.onload = () => {
          heroImage.src = slide.image;
          heroImage.alt = slide.title.replace(/<[^>]*>/g, " ").trim();
          heroImage.classList.remove("changing");
        };

        preload.onerror = () => {
          heroImage.classList.remove("changing");
          console.error("BTF: Hero image could not load:", slide.image);
        };

        preload.src = slide.image;
      }

      document.getElementById("product-kicker").textContent = slide.kicker;

      document.getElementById("product-title").innerHTML = slide.title;

      document.getElementById("product-description").textContent = slide.desc;

      document.getElementById("product-count").textContent =
        `0${index + 1} / 04`;

      document.getElementById("enquire-link").href =
        `contact.html?product=${encodeURIComponent(slide.enquiry)}`;

    });

  });


  // =====================================================
  // 12. FOOTER YEAR
  // =====================================================

  const footerYear = document.getElementById("footer-year");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }


  // =====================================================
  // 13. GSAP SCROLL REVEAL ANIMATIONS
  // =====================================================

  if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

    // Category headings
    gsap.utils.toArray(".category-heading").forEach(heading => {

      gsap.from(heading.children, {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: heading,
          start: "top 85%",
          once: true
        }
      });

    });


    // Product cards — alternating entrance
    gsap.utils.toArray(".catalogue-card").forEach((card, index) => {

      gsap.from(card, {
        y: 65,
        x: index % 2 === 0 ? -20 : 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",

        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          once: true
        }
      });

    });

  }


  // =====================================================
  // 14. IMAGE PATH CHECK
  // =====================================================

  document.querySelectorAll(".catalogue-card img").forEach(img => {

    img.addEventListener("error", () => {
      console.warn("BTF product image missing:", img.getAttribute("src"));
    });

  });


  // =====================================================
  // 15. INITIALISE
  // =====================================================

  console.log("BTF Products initialised.");
  console.log(
    "Total categories:",
    categories.length,
    "| Total products:",
    categories.reduce((total, category) =>
      total + category.products.length, 0
    )
  );

})();