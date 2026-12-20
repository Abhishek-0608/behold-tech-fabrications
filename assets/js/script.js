
/* ======================================
   BTF PRODUCT CAROUSEL
====================================== */

(() => {

    const mainImage = document.getElementById("btfMainProductImage");
    const title = document.getElementById("btfProductTitle");
    const description = document.getElementById("btfProductDescription");
    const count = document.getElementById("btfProductCount");
    const progress = document.getElementById("btfProgressBar");

    const categories = document.querySelectorAll(".btf-category");
    const previous = document.getElementById("btfPrevProduct");
    const next = document.getElementById("btfNextProduct");

    const viewDetailsButton =
        document.getElementById("btfViewDetails");

    if (!mainImage || !title || !description || !categories.length) {
        return;
    }

    const products = [
        {
            key: "powder",
            title: "Filling<br>Machines<span>.</span>",
            description: "Precision filling solutions for powder, liquid and granules.",
            image: "assets/images/liquid-filling.png",
            alt: "Industrial filling machine"
        },
        {
            key: "counting",
            title: "Tablet Counting<br>Machines<span>.</span>",
            description: "Accurate tablet and capsule counting equipment for production lines.",
            image: "assets/images/tablet-counting.png",
            alt: "Industrial tablet counting machine"
        },
        {
            key: "conveyors",
            title: "Conveyor<br>Systems<span>.</span>",
            description: "Efficient conveyor solutions for material handling and production movement.",
            image: "assets/images/conveyor.png",
            alt: "Industrial conveyor system"
        },
        {
            key: "melting",
            title: "Fat Melting<br>Machines<span>.</span>",
            description: "Industrial melting equipment for controlled fat and food processing applications.",
            image: "assets/images/fat-melting.png",
            alt: "Industrial fat melting machine"
        }
    ];

    let currentIndex = 0;
    let selectedProduct = products[0].key;
    let productTimeline = null;


    /* ======================================
       CHANGE FEATURED PRODUCT
    ====================================== */

    function showProduct(index) {

        currentIndex =
            (index + products.length) % products.length;

        const product = products[currentIndex];

        selectedProduct = product.key;

        // Update counter
        if (count) {
            count.textContent =
                String(currentIndex + 1).padStart(2, "0");
        }

        // Update progress
        if (progress) {
            progress.style.width =
                ((currentIndex + 1) / products.length * 100) + "%";
        }

        // Update active category
        categories.forEach((category, i) => {

            const active = i === currentIndex;

            category.classList.toggle("active", active);

            category.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        // Stop any previous transition
        if (productTimeline) {
            productTimeline.kill();
            productTimeline = null;
        }

        // Update content
        const updateProduct = () => {

            mainImage.src = product.image;
            mainImage.alt = product.alt;

            title.innerHTML = product.title;
            description.textContent = product.description;

        };

        // Fallback if GSAP is unavailable
        if (!window.gsap) {

            updateProduct();

            mainImage.classList.remove("changing");

            return;
        }

        // Respect reduced-motion preferences
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            updateProduct();
            return;
        }

        const gsap = window.gsap;

        // CINEMATIC ZOOM TRANSITION
        productTimeline = gsap.timeline({

            onComplete: () => {
                productTimeline = null;
            }

        });

        // Old machine zooms out
        productTimeline.to(mainImage, {

            opacity: 0,
            scale: 0.78,
            duration: 0.3,
            ease: "power2.in"

        });

        // Change machine and text
        productTimeline.call(() => {

            updateProduct();

        });

        // New machine zooms into position
        productTimeline.fromTo(mainImage,

            {
                opacity: 0,
                scale: 1.16
            },

            {
                opacity: 1,
                scale: 1,
                duration: 0.75,
                ease: "power3.out"
            }

        );

        // Animate heading and description
        productTimeline.fromTo(

            [title, description],

            {
                opacity: 0,
                y: 18
            },

            {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.08,
                ease: "power2.out"
            },

            "-=0.5"

        );

    }


    /* ======================================
       CATEGORY BUTTONS
    ====================================== */

    categories.forEach((category) => {

        category.addEventListener("click", () => {

            showProduct(Number(category.dataset.index));

        });

    });


    /* ======================================
       PREVIOUS BUTTON
    ====================================== */

    if (previous) {

        previous.addEventListener("click", () => {

            showProduct(currentIndex - 1);

        });

    }


    /* ======================================
       NEXT BUTTON
    ====================================== */

    if (next) {

        next.addEventListener("click", () => {

            showProduct(currentIndex + 1);

        });

    }


    /* ======================================
       VIEW DETAILS BUTTON
    ====================================== */

    if (viewDetailsButton) {

        viewDetailsButton.addEventListener("click", () => {

            if (typeof window.openBTFProductModal === "function") {

                window.openBTFProductModal(selectedProduct);

            } else {

                console.error(
                    "BTF product modal function is not available."
                );

            }

        });

    }


    /* ======================================
       INITIALISE FIRST PRODUCT
    ====================================== */

    // Set initial content without an entrance delay
    mainImage.src = products[0].image;
    mainImage.alt = products[0].alt;

    title.innerHTML = products[0].title;
    description.textContent = products[0].description;

    if (count) {
        count.textContent = "01";
    }

    if (progress) {
        progress.style.width = "25%";
    }

    categories.forEach((category, i) => {

        const active = i === 0;

        category.classList.toggle("active", active);

        category.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

})();


/* ======================================
   BTF PRODUCT DETAILS MODAL
====================================== */

(() => {

    const modal = document.getElementById("btfProductModal");

    if (!modal) {
        return;
    }

    const modalImage = document.getElementById("btfModalImage");
    const modalCategory = document.getElementById("btfModalCategory");
    const modalTitle = document.getElementById("btfModalTitle");
    const modalDescription = document.getElementById("btfModalDescription");
    const modalCapabilities = document.getElementById("btfModalCapabilities");
    const modalApplications = document.getElementById("btfModalApplications");
    const modalWhy = document.getElementById("btfModalWhy");
    const modalSpecs = document.getElementById("btfModalSpecs");
    const modalEnquiry = document.getElementById("btfModalEnquiry");


    /* ======================================
       PRODUCT DETAILS DATA
    ====================================== */

    const productDetails = {

        powder: {
            category: "FILLING TECHNOLOGY",
            title: "Powder Filling Machines",
            image: "assets/images/powder-filling.png",
            description: "Powder filling machinery for controlled filling and packaging applications.",

            capabilities: [
                "Powder filling applications",
                "Controlled filling configuration",
                "Packaging-line integration",
                "Application-based setup"
            ],

            applications: [
                "Food powder packaging",
                "Pharmaceutical powders",
                "Nutritional products",
                "Industrial powder products"
            ],

            why: "Discuss your product, packaging format and production requirements with BTF to explore a suitable machinery configuration.",

            specs: "Capacity, filling speed and accuracy depend on the selected machine configuration."
        },

        counting: {
            category: "COUNTING TECHNOLOGY",
            title: "Tablet Counting Machines",
            image: "assets/images/tablet-counting.png",
            description: "Counting machinery for tablet and capsule counting applications.",

            capabilities: [
                "Tablet counting",
                "Capsule counting",
                "Container filling integration",
                "Packaging-line compatibility"
            ],

            applications: [
                "Pharmaceutical packaging",
                "Nutraceutical products",
                "Tablet packaging",
                "Capsule packaging"
            ],

            why: "Explore equipment based on your product format, counting requirements and packaging process.",

            specs: "Counting speed, accuracy and compatible product dimensions depend on the selected model."
        },

        conveyors: {
            category: "MATERIAL HANDLING",
            title: "Industrial Conveyor Systems",
            image: "assets/images/conveyor.png",
            description: "Conveyor solutions for material movement and production-line operations.",

            capabilities: [
                "Material transportation",
                "Production-line movement",
                "Layout-based configurations",
                "Machinery integration"
            ],

            applications: [
                "Packaging lines",
                "Manufacturing facilities",
                "Material handling",
                "Production workflows"
            ],

            why: "Explore conveyor configurations based on your material, available space and production flow.",

            specs: "Length, width, belt material, load capacity and speed depend on the conveyor type."
        },

        melting: {
            category: "THERMAL PROCESSING",
            title: "Fat Melting Machines",
            image: "assets/images/fat-melting.png",
            description: "Melting equipment for fat, chocolate and cream processing applications.",

            capabilities: [
                "Fat melting applications",
                "Chocolate melting",
                "Cream processing",
                "Application-based configuration"
            ],

            applications: [
                "Food processing",
                "Chocolate production",
                "Cream preparation",
                "Confectionery applications"
            ],

            why: "Discuss your material and production requirements with BTF to explore a suitable melting solution.",

            specs: "Capacity, temperature range and heating arrangement depend on the selected machine."
        }

    };


    /* ======================================
       OPEN PRODUCT POPUP
    ====================================== */

    window.openBTFProductModal = function (productKey) {

        const product = productDetails[productKey];

        if (!product) {
            return;
        }

        modalCategory.textContent = product.category;
        modalTitle.textContent = product.title;
        modalDescription.textContent = product.description;

        if (modalImage) {
            modalImage.src = product.image;
            modalImage.alt = product.title;
        }

        modalWhy.textContent = product.why;
        modalSpecs.textContent = product.specs;

        modalCapabilities.replaceChildren();
        modalApplications.replaceChildren();

        product.capabilities.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            modalCapabilities.appendChild(li);

        });

        product.applications.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            modalApplications.appendChild(li);

        });

        modalEnquiry.href =
            "contact.html?product=" + encodeURIComponent(product.title);

        modal.classList.add("is-open");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    };


    /* ======================================
       CLOSE POPUP
    ====================================== */

    function closeModal() {

        modal.classList.remove("is-open");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    modal.querySelectorAll("[data-modal-close]").forEach(button => {

        button.addEventListener("click", closeModal);

    });


    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("is-open")
        ) {

            closeModal();

        }

    });

/* ======================================
   BTF GSAP SHOWCASE ENTRANCE
====================================== */

if (window.gsap) {

    const gsap = window.gsap;

    const intro = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    intro.from(".btf-product-info", {
        opacity: 0,
        x: -45,
        duration: 0.9
    });

    intro.from(".btf-product-image-wrap", {
        opacity: 0,
        scale: 0.82,
        y: 25,
        duration: 1.1
    }, "-=0.6");

    intro.from(".btf-product-selector .btf-category", {
        opacity: 0,
        x: 35,
        stagger: 0.14,
        duration: 0.65
    }, "-=0.75");

    intro.from(".btf-product-features .btf-feature", {
        opacity: 0,
        y: 20,
        stagger: 0.12,
        duration: 0.55
    }, "-=0.45");

}
console.log("GSAP:", window.gsap);

})();
