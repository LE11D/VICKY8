// Configuration simple
const PHONE_WHATSAPP = "2250712062419"; // sans + ni espaces

// Produits : utiliser les images qui sont déjà dans le dossier racine
const produitsCrepes = [
    {
        id: "pate-crepe",
        nom: "Pâte à crêpe maison",
        prix: 2500,
        image: "Pâte a crêpe 7 a  2500.jpeg",
        description: "Pâte prête à cuire, réalisée avec vos ingrédients frais."
    },
    {
        id: "crepe-nutella",
        nom: "Crêpe au Nutella",
        prix: 2500,
        image: "crêpe au nutella 7 a  2500.jpg",
        description: "Crêpe généreuse garnie de Nutella."
    },
    {
        id: "crepe-sucre",
        nom: "Crêpe au sucre",
        prix: 2000,
        image: "crêpe  sucre sans gluten 7 a  2000.jpeg",
        description: "Crêpe légère au sucre (version sans gluten sur votre photo)."
    },
    {
        id: "crepe-ble-noir",
        nom: "Crêpe blé noir cacao",
        prix: 2500,
        image: "crepe de ble noir cacao 7 a 2500.jpeg",
        description: "Crêpe de blé noir au cacao."
    },
    {
        id: "crepe-suzette",
        nom: "Crêpe Suzette",
        prix: 3500,
        image: "crepe-suzette 7 a 3500.jpg",
        description: "Crêpe à l’orange inspirée de votre photo."
    }
];

// Vêtements (images externes légères)
const produitsVetements = [
    {
        id: "robe-ete",
        nom: "Robe d'été légère",
        prix: 15000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=70",
        description: "Robe estivale fluide et confortable."
    },
    {
        id: "tshirt-blanc",
        nom: "T-shirt blanc basique",
        prix: 5000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=70",
        description: "T-shirt simple, à associer avec tout."
    },
    {
        id: "chemise-carreaux",
        nom: "Chemise à carreaux",
        prix: 8000,
        image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=500&q=70",
        description: "Chemise tendance pour un look casual."
    }
];

// État du panier
let panier = [];

// Sélecteurs
const crepesGrid = document.getElementById("crepesGrid");
const vetementsGrid = document.getElementById("vetementsGrid");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const validateCartBtn = document.getElementById("validateCart");
const backToTopBtn = document.getElementById("backToTop");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearSpan = document.getElementById("year");

// Initialisation
document.addEventListener("DOMContentLoaded", function () {
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Repérer sur quelle page on se trouve
    var currentFile = window.location.pathname.split("/").pop() || "index.html";

    // Remplir les grilles selon la page
    if (currentFile === "index.html") {
        renderProduits(crepesGrid, produitsCrepes.slice(0, 3));
        renderProduits(vetementsGrid, produitsVetements.slice(0, 3));
    } else if (currentFile === "crepes.html") {
        renderProduits(crepesGrid, produitsCrepes);
    } else if (currentFile === "vetements.html") {
        renderProduits(vetementsGrid, produitsVetements);
    }

    restaurerPanier();
    mettreAJourAffichagePanier();

    // Mettre en évidence le lien actif dans la nav
    activerLienNavigation(currentFile);

    // Animations de révélation au scroll
    initialiserAnimationsScroll();

    // Nav mobile
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
            });
        });
    }

    // Panier
    if (openCartBtn) {
        openCartBtn.addEventListener("click", ouvrirPanier);
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener("click", fermerPanier);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener("click", function (e) {
            if (e.target === cartOverlay) {
                fermerPanier();
            }
        });
    }
    if (validateCartBtn) {
        validateCartBtn.addEventListener("click", validerCommandeWhatsApp);
    }

    // Contact : empêcher rechargement
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Merci, votre message a bien été enregistré (simulation, pas d'envoi réel).");
            contactForm.reset();
        });
    }

    // Scroll / back to top
    window.addEventListener("scroll", function () {
        if (!backToTopBtn) return;
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});

// Rendu produits
function renderProduits(container, produits) {
    if (!container || !produits) return;
    container.innerHTML = "";
    produits.forEach(function (p, index) {
        const card = document.createElement("article");
        card.className = "product-card reveal";
        card.style.transitionDelay = (0.05 * index) + "s";
        card.innerHTML = `
            <div class="product-image">
                <img src="${p.image}" alt="${p.nom}" />
            </div>
            <div class="product-body">
                <div class="product-title">${p.nom}</div>
                <div class="product-desc">${p.description}</div>
                <div class="product-meta">
                    <span class="product-price">${p.prix.toLocaleString("fr-FR")} FCFA</span>
                    <span class="product-tag">${p.id.indexOf("crepe") !== -1 || p.id === "pate-crepe" ? "Crêpe" : "Vêtement"}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" data-id="${p.id}">Ajouter au panier</button>
                </div>
            </div>
        `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", function () {
            ajouterAuPanier(p);
        });
        container.appendChild(card);
    });
}

// Lien de navigation actif
function activerLienNavigation(currentFile) {
    var links = document.querySelectorAll(".nav-links a");
    links.forEach(function (link) {
        var href = link.getAttribute("href");
        if (!href) return;
        var file = href.split("#")[0];
        if (file === "" && currentFile === "index.html") {
            link.classList.add("active");
        } else if (file === currentFile) {
            link.classList.add("active");
        }
    });
}

// IntersectionObserver pour révéler les éléments
function initialiserAnimationsScroll() {
    const elementsAReveler = [];

    const heroInner = document.querySelector(".hero-inner");
    if (heroInner) {
        heroInner.classList.add("reveal");
        elementsAReveler.push(heroInner);
    }

    document.querySelectorAll(".section-header").forEach(function (el) {
        el.classList.add("reveal");
        elementsAReveler.push(el);
    });

    const contactGrid = document.querySelector(".contact-grid");
    if (contactGrid) {
        contactGrid.classList.add("reveal");
        elementsAReveler.push(contactGrid);
    }

    document.querySelectorAll(".product-card").forEach(function (el) {
        elementsAReveler.push(el);
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elementsAReveler.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback : tout visible directement
        elementsAReveler.forEach(function (el) {
            el.classList.add("visible");
        });
    }
}

// Gestion panier
function ajouterAuPanier(produit) {
    const index = panier.findIndex(function (item) { return item.id === produit.id; });
    if (index !== -1) {
        panier[index].quantite += 1;
    } else {
        panier.push({
            id: produit.id,
            nom: produit.nom,
            prix: produit.prix,
            image: produit.image,
            quantite: 1
        });
    }
    sauvegarderPanier();
    mettreAJourAffichagePanier();
    ouvrirPanier();
}

function modifierQuantite(id, delta) {
    const index = panier.findIndex(function (item) { return item.id === id; });
    if (index === -1) return;
    panier[index].quantite += delta;
    if (panier[index].quantite <= 0) {
        panier.splice(index, 1);
    }
    sauvegarderPanier();
    mettreAJourAffichagePanier();
}

function supprimerDuPanier(id) {
    panier = panier.filter(function (item) { return item.id !== id; });
    sauvegarderPanier();
    mettreAJourAffichagePanier();
}

function calculerTotal() {
    return panier.reduce(function (total, item) {
        return total + item.prix * item.quantite;
    }, 0);
}

function mettreAJourAffichagePanier() {
    if (!cartItems || !cartTotal || !cartCount) return;

    if (panier.length === 0) {
        cartItems.innerHTML = "<p>Votre panier est vide.</p>";
    } else {
        cartItems.innerHTML = "";
        panier.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "cart-item";
            row.innerHTML = `
                <img src="${item.image}" alt="${item.nom}" />
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.nom}</div>
                    <div class="cart-item-line">${item.prix.toLocaleString("fr-FR")} FCFA x ${item.quantite}</div>
                    <div class="cart-item-actions">
                        <div class="cart-qty">
                            <button type="button" data-id="${item.id}" data-delta="-1">-</button>
                            <span>${item.quantite}</span>
                            <button type="button" data-id="${item.id}" data-delta="1">+</button>
                        </div>
                        <button class="cart-remove" type="button" data-id="${item.id}">Supprimer</button>
                    </div>
                </div>
            `;

            const moinsBtn = row.querySelector('button[data-delta="-1"]');
            const plusBtn = row.querySelector('button[data-delta="1"]');
            const removeBtn = row.querySelector(".cart-remove");

            moinsBtn.addEventListener("click", function () {
                modifierQuantite(item.id, -1);
            });
            plusBtn.addEventListener("click", function () {
                modifierQuantite(item.id, 1);
            });
            removeBtn.addEventListener("click", function () {
                supprimerDuPanier(item.id);
            });

            cartItems.appendChild(row);
        });
    }

    const total = calculerTotal();
    cartTotal.textContent = total.toLocaleString("fr-FR") + " FCFA";

    const count = panier.reduce(function (s, item) { return s + item.quantite; }, 0);
    cartCount.textContent = count;
}

function sauvegarderPanier() {
    try {
        localStorage.setItem("panier_vicky", JSON.stringify(panier));
    } catch (e) {
        console.error("Impossible de sauvegarder le panier", e);
    }
}

function restaurerPanier() {
    try {
        const saved = localStorage.getItem("panier_vicky");
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                panier = parsed;
            }
        }
    } catch (e) {
        panier = [];
    }
}

function ouvrirPanier() {
    if (cartOverlay) {
        cartOverlay.classList.add("open");
    }
}

function fermerPanier() {
    if (cartOverlay) {
        cartOverlay.classList.remove("open");
    }
}

// Validation WhatsApp
function validerCommandeWhatsApp() {
    if (panier.length === 0) {
        alert("Votre panier est vide.");
        return;
    }

    let message = "Bonjour, je souhaite passer commande :%0A%0A";
    panier.forEach(function (item) {
        message += "- " + item.nom + " : " + item.quantite + " x " + item.prix.toLocaleString("fr-FR") + " FCFA%0A";
    });
    const total = calculerTotal();
    message += "%0ATotal : " + total.toLocaleString("fr-FR") + " FCFA%0A";
    message += "%0A---%0AMon nom : %0AMon téléphone : %0AMon adresse : ";

    const url = "https://wa.me/" + PHONE_WHATSAPP + "?text=" + message;
    window.open(url, "_blank");
}


