
// =====================================
// BTF - DYNAMIC ISLAND NAVIGATION
// =====================================

const island = document.getElementById("dynamicIsland");
const islandToggle = document.getElementById("islandToggle");

if (island) {

    // Open navbar when logo is tapped
    const brand = island.querySelector(".island-brand");

    brand.addEventListener("click", function (event) {

        if (!island.classList.contains("expanded")) {
            event.preventDefault();
            island.classList.add("expanded");

            if (islandToggle) {
                islandToggle.setAttribute("aria-expanded", "true");
            }
        }

    });

    // Mobile close button
    if (islandToggle) {

        islandToggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const isOpen = island.classList.contains("expanded");

            island.classList.toggle("expanded", !isOpen);
            islandToggle.setAttribute("aria-expanded", String(!isOpen));
        });

    }

    // Close when clicking outside
    document.addEventListener("click", function (event) {

        if (!island.contains(event.target)) {
            island.classList.remove("expanded");

            if (islandToggle) {
                islandToggle.setAttribute("aria-expanded", "false");
            }
        }

    });

    // Close after selecting a navigation link
    island.querySelectorAll(".island-link").forEach(function (link) {

        link.addEventListener("click", function () {
            island.classList.remove("expanded");

            if (islandToggle) {
                islandToggle.setAttribute("aria-expanded", "false");
            }
        });

    });

}

// Footer year
const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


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
            image: "assets/images/powder-filling.png",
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


    // CHANGE FEATURED PRODUCT

    function showProduct(index) {

        currentIndex =
            (index + products.length) % products.length;

        const product = products[currentIndex];

        selectedProduct = product.key;

        mainImage.classList.add("changing");

        window.setTimeout(() => {

            mainImage.src = product.image;
            mainImage.alt = product.alt;

            title.innerHTML = product.title;
            description.textContent = product.description;

            mainImage.classList.remove("changing");

        }, 180);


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

        categories.forEach((category, index) => {

            const active = index === currentIndex;

            category.classList.toggle("active", active);

            category.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }


    // CATEGORY BUTTONS

    categories.forEach((category) => {

        category.addEventListener("click", () => {

            showProduct(Number(category.dataset.index));

        });

    });


    // PREVIOUS BUTTON

    if (previous) {

        previous.addEventListener("click", () => {

            showProduct(currentIndex - 1);

        });

    }


    // NEXT BUTTON

    if (next) {

        next.addEventListener("click", () => {

            showProduct(currentIndex + 1);

        });

    }


    // VIEW DETAILS BUTTON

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


    // INITIALISE FIRST PRODUCT

    showProduct(0);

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


    // OPEN PRODUCT POPUP

    window.openBTFProductModal = function (productKey) {

        const product = productDetails[productKey];

        if (!product) return;

        modalCategory.textContent = product.category;
        modalTitle.textContent = product.title;
        modalDescription.textContent = product.description;

        modalImage.src = product.image;
        modalImage.alt = product.title;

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


    // CLOSE POPUP

    function closeModal() {

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    modal.querySelectorAll("[data-modal-close]").forEach(button => {
        button.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            modal.classList.contains("is-open")) {

            closeModal();

        }

    });

})();