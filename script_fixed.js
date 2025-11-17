// Configuration de l'application
const CONFIG = {
    currency: 'FCFA',
    freeShippingThreshold: 10000,
    phoneNumber: '+2250712062419',
    whatsappMessage: 'Bonjour, je souhaite commander les articles suivants :',
    companyName: 'Votre Boutique'
};

// Fonction pour formater les noms de fichiers en noms de produits
function formatProductName(filename) {
    // Supprimer l'extension du fichier
    let name = filename.replace(/\.[^/.]+$/, '');
    
    // Remplacer les underscores et tirets par des espaces
    name = name.replace(/[_-]/g, ' ');
    
    // Mettre en majuscule la première lettre de chaque mot
    return name.split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Générer un prix aléatoire entre min et max
function getRandomPrice(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Liste des extensions d'images à rechercher
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const IGNORED_FILES = ['logo', 'banner', 'hero', 'background'];

// Fonction pour détecter les images dans le dossier
function detecterImagesDisponibles() {
    // Cette fonction serait normalement remplacée par un appel au système de fichiers
    // Pour l'instant, nous allons retourner une liste statique d'images
    return [
        'Pâte a crêpe 7 a  2500.jpeg',
        'crepe de ble noir cacao 7 a 2500.jpeg',
        'crepe-suzette 7 a 3500.jpg',
        'crêpe  sucre sans gluten 7 a  2000.jpeg',
        'crêpe au nutella 7 a  2500.jpg'
    ];
}

// Liste des images disponibles
const imagesDisponibles = detecterImagesDisponibles();

// Créer des produits à partir des images
function creerProduitsDepuisImages() {
    const produits = [];
    const nomsUtilises = new Set();
    
    imagesDisponibles.forEach((image, index) => {
        // Ignorer les fichiers qui ne sont pas des images
        if (!IMAGE_EXTENSIONS.some(ext => image.toLowerCase().endsWith('.' + ext))) {
            return;
        }
        
        // Ignorer les fichiers système ou spéciaux
        if (IGNORED_FILES.some(ignored => image.toLowerCase().includes(ignored))) {
            return;
        }
        
        // Extraire le nom du fichier sans extension
        const nomFichier = image.split('.').slice(0, -1).join('.');
        
        // Générer un nom de produit à partir du nom du fichier
        let nomProduit = formatProductName(nomFichier);
        
        // S'assurer que le nom est unique
        let compteur = 1;
        let nomUnique = nomProduit;
        while (nomsUtilises.has(nomUnique)) {
            nomUnique = `${nomProduit} ${compteur}`;
            compteur++;
        }
        nomProduit = nomUnique;
        nomsUtilises.add(nomProduit);
        
        // Déterminer la catégorie en fonction du nom du fichier
        const nomLower = nomFichier.toLowerCase();
        let categorie = 'autre';
        
        if (nomLower.includes('robe') || nomLower.includes('t-shirt') || 
            nomLower.includes('pantalon') || nomLower.includes('jupe')) {
            categorie = 'vetement';
        } else if (nomLower.includes('crepe') || nomLower.includes('crêpe')) {
            categorie = 'crepe';
        }
        
        // Générer un prix aléatoire entre 1000 et 20000 FCFA
        const prix = getRandomPrice(1000, 20000);
        
        // Créer l'objet produit
        produits.push({
            id: `produit-${index + 1}`,
            nom: nomProduit,
            prix: prix,
            image: `./${image}`,
            categorie: categorie,
            description: `Délicieuse ${nomProduit} préparée avec des ingrédients frais`,
            enStock: true,
            nouveau: Math.random() > 0.7,
            solde: Math.random() > 0.8 ? Math.floor(Math.random() * 30) + 10 : undefined
        });
    });
    
    return produits;
}

// Produits supplémentaires
const produitsSupplementaires = [
    // Vêtements
    {
        id: 'vetement-01',
        nom: 'Robe d\'Été Florale',
        prix: 15000,
        image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'vetement',
        description: 'Robe légère à motifs floraux pour un style bohème élégant',
        tailles: ['S', 'M', 'L'],
        couleurs: ['Rouge', 'Bleu', 'Jaune'],
        enStock: true,
        nouveau: true
    },
    {
        id: 'vetement-02',
        nom: 'Costume Classique',
        prix: 18000,
        image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'vetement',
        description: 'Costume élégant pour les occasions spéciales',
        tailles: ['M', 'L', 'XL'],
        couleurs: ['Noir', 'Bleu marine', 'Gris'],
        enStock: true
    },
    {
        id: 'vetement-03',
        nom: 'T-shirt Graphique',
        prix: 4500,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'vetement',
        description: 'T-shirt décontracté avec impression graphique',
        tailles: ['S', 'M', 'L', 'XL'],
        couleurs: ['Blanc', 'Noir', 'Gris'],
        enStock: true,
        solde: 15
    },
    {
        id: 'vetement-04',
        nom: 'Jean Slim Noir',
        prix: 12000,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'vetement',
        description: 'Jean slim noir élégant et confortable',
        tailles: ['36', '38', '40', '42'],
        couleurs: ['Noir', 'Bleu foncé'],
        enStock: true
    },
    
    // Crêpes
    {
        id: 'crepe-01',
        nom: 'Crêpe Chocolat Banane',
        prix: 3500,
        image: 'https://images.unsplash.com/photo-1582719366766-35c8a06d7d6b?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'sucré',
        description: 'Crêpe garnie de chocolat fondu et de bananes fraîches',
        ingredients: ['Farine', 'Œufs', 'Lait', 'Chocolat', 'Banane'],
        enStock: true,
        nouveau: true
    },
    {
        id: 'crepe-02',
        nom: 'Crêpe Salée Complète',
        prix: 4000,
        image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'salé',
        description: 'Crêpe garnie de jambon, fromage et œuf',
        ingredients: ['Farine de sarrasin', 'Œufs', 'Lait', 'Jambon', 'Fromage', 'Œuf au plat'],
        enStock: true
    },
    {
        id: 'crepe-03',
        nom: 'Crêpe aux Fruits Rouges',
        prix: 3800,
        image: 'https://images.unsplash.com/photo-1562440499-824d7d3dae62?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'sucré',
        description: 'Crêpe garnie de fruits rouges frais et de crème chantilly',
        ingredients: ['Farine', 'Œufs', 'Lait', 'Fruits rouges', 'Crème chantilly'],
        enStock: true,
        solde: 10
    },
    {
        id: 'crepe-04',
        nom: 'Crêpe au Sucre et Cannelle',
        prix: 2500,
        image: 'https://images.unsplash.com/photo-1587018278543-6a9eefd6af71?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
        categorie: 'sucré',
        description: 'Crêpe simple et délicieuse saupoudrée de sucre et de cannelle',
        ingredients: ['Farine', 'Œufs', 'Lait', 'Sucre', 'Cannelle'],
        enStock: true
    }
];

const produits = {
    crepes: [
        // Produits existants
        { 
            id: 'pate-crepe',
            nom: 'Pâte à Crêpe', 
            prix: 2500, 
            image: './Pâte a crêpe 7 a  2500.jpeg',
            categorie: 'sucré',
            description: 'Pâte à crêpe maison prête à cuire',
            ingredients: ['Farine', 'Œufs', 'Lait', 'Sucre vanillé', 'Sel'],
            popularite: 5,
            enStock: true,
            nouveau: true
        },
        { 
            id: 'crepe-chocolat',
            nom: 'Crêpe au Chocolat', 
            prix: 2500, 
            image: 'https://images.unsplash.com/photo-1587018278543-6a9eefd6af71?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
            categorie: 'sucré',
            description: 'Crêpe garnie de chocolat fondu',
            ingredients: ['Farine', 'Œufs', 'Lait', 'Chocolat noir'],
            popularite: 4,
            enStock: true
        },
        { 
            id: 'crepe-nutella',
            nom: 'Crêpe Nutella', 
            prix: 2500, 
            image: './crêpe au nutella 7 a  2500.jpg',
            categorie: 'sucré',
            description: 'Crêpe moelleuse garnie de Nutella et de noisettes concassées',
            ingredients: ['Farine', 'Œufs', 'Lait', 'Nutella', 'Noisettes'],
            popularite: 5,
            enStock: true,
            nouveau: true
        },
        { 
            id: 'crepe-sucre',
            nom: 'Crêpe au Sucre', 
            prix: 2000, 
            image: './crêpe  sucre sans gluten 7 a  2000.jpeg',
            categorie: 'sucré',
            description: 'Crêpe légère saupoudrée de sucre',
            ingredients: ['Farine sans gluten', 'Œufs', 'Lait d\'amande', 'Sucre de canne'],
            popularite: 3,
            enStock: true,
            sansGluten: true
        },
        { 
            id: 'crepe-suzette',
            nom: 'Crêpe Suzette', 
            prix: 3500, 
            image: './crepe-suzette 7 a 3500.jpg',
            categorie: 'sucré',
            description: 'Crêpe flambée au Grand Marnier et zeste d\'orange',
            ingredients: ['Farine', 'Œufs', 'Lait', 'Beurre', 'Sucre', 'Orange', 'Grand Marnier'],
            popularite: 4,
            enStock: true,
            nouveau: true
        },
        { 
            id: 'galette-complete',
            nom: 'Galette Complète', 
            prix: 3000, 
            image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
            categorie: 'salé',
            description: 'Galette de sarrasin garnie de jambon, fromage et œuf',
            ingredients: ['Farine de sarrasin', 'Œufs', 'Eau', 'Sel', 'Jambon', 'Fromage râpé', 'Œuf au plat'],
            popularite: 4,
            enStock: true
        },
        { 
            id: 'crepe-ble-noir',
            nom: 'Crêpe au Blé Noir', 
            prix: 2500, 
            image: './crepe de ble noir cacao 7 a 2500.jpeg',
            categorie: 'sucré',
            description: 'Crêpe de blé noir garnie de pépites de chocolat',
            ingredients: ['Farine de blé noir', 'Œufs', 'Lait', 'Pépites de chocolat'],
            popularite: 4,
            enStock: true
        },
        { 
            id: 'crepe-speculoos',
            nom: 'Crêpe Spéculoos', 
            prix: 2500, 
            image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
            categorie: 'sucré',
            description: 'Crêpe garnie de pâte à tartiner Spéculoos',
            ingredients: ['Farine', 'Œufs', 'Lait', 'Pâte à tartiner Spéculoos', 'Biscuits Spéculoos'],
            popularite: 3,
            enStock: true
        },
        // Ajouter les produits supplémentaires de type crêpe
        ...produitsSupplementaires.filter(p => p.categorie === 'sucré' || p.categorie === 'salé')
    ],
    vetements: [
        // Produits existants
        { 
            id: 'tshirt-blanc',
            nom: 'T-shirt Blanc Basique', 
            prix: 2500, 
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80',
            categorie: 'haut',
            description: 'T-shirt en coton bio pour un confort optimal',
            tailles: ['S', 'M', 'L', 'XL'],
            couleurs: ['Blanc', 'Noir', 'Gris'],
            enStock: true,
            nouveau: true
        },
        // Ajouter les produits supplémentaires de type vêtement
        ...produitsSupplementaires.filter(p => p.categorie === 'vetement')
    ]
};

// État de l'application
let panier = JSON.parse(localStorage.getItem('panier')) || [];
let isMenuOpen = false;

// Éléments du DOM
const elements = {
    menuToggle: document.querySelector('.menu-toggle'),
    navLinks: document.querySelector('.nav-links'),
    panierBtn: document.querySelector('.panier-btn'),
    panierOverlay: document.querySelector('.panier-overlay'),
    panierClose: document.querySelector('.panier-close'),
    panierContent: document.querySelector('.panier-content'),
    panierTotal: document.querySelector('.panier-total'),
    panierCount: document.querySelector('.panier-count'),
    crepesGrid: document.getElementById('crepes-grid'),
    vetementsGrid: document.getElementById('vetements-grid'),
    validerCommandeBtn: document.getElementById('valider-commande')
};

// Initialisation de l'application
function init() {
    console.log('Initialisation de l\'application...');
    setupEventListeners();
    afficherProduits();
    mettreAJourPanier();
    setupScrollAnimations();
    
    // Afficher les produits générés à partir des images
    const produitsImages = creerProduitsDepuisImages();
    console.log('Produits générés à partir des images :', produitsImages);
    
    // Ajouter les produits générés aux catégories appropriées
    produitsImages.forEach(produit => {
        if (produit.categorie === 'vetement') {
            produits.vetements.push(produit);
        } else if (produit.categorie === 'crepe') {
            produits.crepes.push(produit);
        }
    });
    
    // Mettre à jour l'affichage
    afficherProduits();
}

// Afficher les produits avec plus de détails
function afficherProduits() {
    console.log('Début de l\'affichage des produits...');
    
    // Vider les grilles
    if (elements.crepesGrid) {
        elements.crepesGrid.innerHTML = '';
        produits.crepes.forEach(produit => {
            elements.crepesGrid.appendChild(creerCarteProduit(produit, false));
        });
    }
    
    if (elements.vetementsGrid) {
        elements.vetementsGrid.innerHTML = '';
        produits.vetements.forEach(produit => {
            elements.vetementsGrid.appendChild(creerCarteProduit(produit, true));
        });
    }
    
    console.log('Affichage des produits terminé.');
}

// Créer une carte de produit améliorée
function creerCarteProduit(produit, isVetement = false) {
    const carte = document.createElement('div');
    carte.className = 'product-card';
    
    // Badge Nouveau ou Solde
    let badge = '';
    if (produit.nouveau) {
        badge = '<span class="badge new">Nouveau</span>';
    } else if (produit.solde) {
        badge = `<span class="badge sale">-${produit.solde}%</span>`;
    }
    
    // Image du produit
    const image = document.createElement('img');
    image.src = produit.image;
    image.alt = produit.nom;
    image.onerror = function() {
        this.src = 'https://via.placeholder.com/300x200?text=Image+non+disponible';
    };
    
    // Contenu de la carte
    const contenu = document.createElement('div');
    contenu.className = 'product-content';
    
    const titre = document.createElement('h3');
    titre.textContent = produit.nom;
    
    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = produit.description;
    
    const prix = document.createElement('p');
    prix.className = 'product-price';
    
    if (produit.prixAvant) {
        const prixBarre = document.createElement('span');
        prixBarre.className = 'price-before';
        prixBarre.textContent = `${produit.prixAvant} ${CONFIG.currency}`;
        prix.appendChild(prixBarre);
        prix.innerHTML += ' ';
    }
    
    const prixActuel = document.createElement('span');
    const prixFinal = produit.solde 
        ? Math.round(produit.prix * (1 - produit.solde / 100))
        : produit.prix;
    
    prixActuel.textContent = `${prixFinal} ${CONFIG.currency}`;
    prix.appendChild(prixActuel);
    
    // Options de taille pour les vêtements
    let optionsTaille = '';
    if (isVetement && produit.tailles) {
        optionsTaille = `
            <div class="size-options">
                <label>Taille :</label>
                <select class="size-select">
                    ${produit.tailles.map(taille => `<option value="${taille}">${tailre}</option>`).join('')}
                </select>
            </div>
        `;
    }
    
    // Bouton d'ajout au panier
    const boutonAjout = document.createElement('button');
    boutonAjout.className = 'btn btn-primary';
    boutonAjout.textContent = 'Ajouter au panier';
    boutonAjout.onclick = () => {
        const taille = isVetement && produit.tailles 
            ? document.querySelector(`#${produit.id} .size-select`)?.value 
            : null;
        ajouterAuPanier(produit.id, taille);
    };
    
    // Assemblage de la carte
    contenu.appendChild(titre);
    contenu.appendChild(description);
    contenu.appendChild(prix);
    
    if (optionsTaille) {
        contenu.insertAdjacentHTML('beforeend', optionsTaille);
    }
    
    contenu.appendChild(boutonAjout);
    
    carte.appendChild(image);
    if (badge) {
        carte.insertAdjacentHTML('beforeend', badge);
    }
    carte.appendChild(contenu);
    
    return carte;
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Menu mobile
    if (elements.menuToggle) {
        elements.menuToggle.addEventListener('click', toggleMenu);
    }
    
    // Panier
    if (elements.panierBtn) {
        elements.panierBtn.addEventListener('click', ouvrirPanier);
    }
    
    if (elements.panierClose) {
        elements.panierClose.addEventListener('click', fermerPanier);
    }
    
    if (elements.validerCommandeBtn) {
        elements.validerCommandeBtn.addEventListener('click', validerCommande);
    }
    
    // Fermer le panier en cliquant en dehors
    if (elements.panierOverlay) {
        elements.panierOverlay.addEventListener('click', (e) => {
            if (e.target === elements.panierOverlay) {
                fermerPanier();
            }
        });
    }
    
    // Gestion du défilement pour le header fixe
    let lastScroll = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Défilement vers le bas
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Défilement vers le haut
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });
}

// Gestion du menu mobile
function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (elements.navLinks) {
        elements.navLinks.classList.toggle('active', isMenuOpen);
    }
    
    if (elements.menuToggle) {
        elements.menuToggle.setAttribute('aria-expanded', isMenuOpen);
    }
}

// Gestion du panier
function ouvrirPanier() {
    if (elements.panierOverlay) {
        elements.panierOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function fermerPanier() {
    if (elements.panierOverlay) {
        elements.panierOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Ajouter un produit au panier
function ajouterAuPanier(produitId, taille = null) {
    const produit = trouverProduitParId(produitId);
    
    if (!produit) {
        console.error('Produit non trouvé :', produitId);
        return;
    }
    
    // Vérifier si le produit est déjà dans le panier avec la même taille
    const index = panier.findIndex(item => 
        item.id === produitId && item.taille === taille
    );
    
    if (index !== -1) {
        // Produit déjà dans le panier, incrémenter la quantité
        panier[index].quantite += 1;
    } else {
        // Ajouter un nouveau produit au panier
        panier.push({
            id: produitId,
            nom: produit.nom,
            prix: produit.prix,
            taille: taille,
            quantite: 1,
            image: produit.image
        });
    }
    
    // Mettre à jour le stock local et l'interface utilisateur
    sauvegarderPanier();
    mettreAJourPanier();
    
    // Afficher une notification
    afficherNotification(`${produit.nom} a été ajouté au panier`, 'success');
}

// Supprimer un produit du panier
function supprimerDuPanier(produitId, taille = null) {
    const index = panier.findIndex(item => 
        item.id === produitId && item.taille === taille
    );
    
    if (index !== -1) {
        if (panier[index].quantite > 1) {
            // Décrémenter la quantité si supérieure à 1
            panier[index].quantite -= 1;
        } else {
            // Supprimer complètement l'article
            panier.splice(index, 1);
        }
        
        // Mettre à jour le stock local et l'interface utilisateur
        sauvegarderPanier();
        mettreAJourPanier();
    }
}

// Modifier la quantité d'un produit dans le panier
function modifierQuantite(produitId, delta, taille = null) {
    const index = panier.findIndex(item => 
        item.id === produitId && item.taille === taille
    );
    
    if (index !== -1) {
        const nouvelleQuantite = panier[index].quantite + delta;
        
        if (nouvelleQuantite > 0) {
            panier[index].quantite = nouvelleQuantite;
        } else {
            // Supprimer l'article si la quantité est nulle ou négative
            panier.splice(index, 1);
        }
        
        // Mettre à jour le stock local et l'interface utilisateur
        sauvegarderPanier();
        mettreAJourPanier();
    }
}

// Sauvegarder le panier dans le localStorage
function sauvegarderPanier() {
    try {
        localStorage.setItem('panier', JSON.stringify(panier));
        
        // Mettre à jour le compteur du panier
        if (elements.panierCount) {
            const totalItems = panier.reduce((total, item) => total + item.quantite, 0);
            elements.panierCount.textContent = totalItems;
            elements.panierCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    } catch (e) {
        console.error('Erreur lors de la sauvegarde du panier :', e);
    }
}

// Mettre à jour l'affichage du panier
function mettreAJourPanier() {
    if (!elements.panierContent) return;
    
    if (panier.length === 0) {
        elements.panierContent.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        
        if (elements.panierTotal) {
            elements.panierTotal.textContent = `Total : 0 ${CONFIG.currency}`;
        }
        
        return;
    }
    
    // Générer le contenu du panier
    let contenuHTML = '';
    let total = 0;
    
    panier.forEach((item, index) => {
        const produit = trouverProduitParId(item.id);
        const sousTotal = item.quantite * item.prix;
        total += sousTotal;
        
        contenuHTML += `
            <div class="cart-item">
                <img src="${item.image || 'https://via.placeholder.com/50'}" alt="${item.nom}">
                <div class="cart-item-details">
                    <h4>${item.nom}</h4>
                    ${item.taille ? `<p>Taille : ${item.taille}</p>` : ''}
                    <p>${item.prix} ${CONFIG.currency} x ${item.quantite}</p>
                    <p class="cart-item-subtotal">Sous-total : ${sousTotal} ${CONFIG.currency}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-quantity" onclick="modifierQuantite('${item.id}', -1, '${item.taille || ''}')">-</button>
                    <span>${item.quantite}</span>
                    <button class="btn-quantity" onclick="modifierQuantite('${item.id}', 1, '${item.taille || ''}')">+</button>
                    <button class="btn-remove" onclick="supprimerDuPanier('${item.id}', '${item.taille || ''}')">×</button>
                </div>
            </div>
        `;
    });
    
    // Ajouter le bouton de validation
    contenuHTML += `
        <div class="cart-actions">
            <button id="valider-commande" class="btn btn-primary">Valider la commande</button>
        </div>
    `;
    
    elements.panierContent.innerHTML = contenuHTML;
    
    // Mettre à jour le total
    if (elements.panierTotal) {
        elements.panierTotal.textContent = `Total : ${total} ${CONFIG.currency}`;
    }
    
    // Mettre à jour le compteur du panier
    if (elements.panierCount) {
        const totalItems = panier.reduce((total, item) => total + item.quantite, 0);
        elements.panierCount.textContent = totalItems;
        elements.panierCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Trouver un produit par son ID
function trouverProduitParId(produitId) {
    // Rechercher dans les crêpes
    const crepe = produits.crepes.find(p => p.id === produitId);
    if (crepe) return crepe;
    
    // Rechercher dans les vêtements
    const vetement = produits.vetements.find(p => p.id === produitId);
    if (vetement) return vetement;
    
    // Rechercher dans les produits supplémentaires
    return produitsSupplementaires.find(p => p.id === produitId);
}

// Valider la commande
function validerCommande() {
    if (panier.length === 0) {
        afficherNotification('Votre panier est vide', 'error');
        return;
    }
    
    // Préparer le message WhatsApp
    let message = encodeURIComponent(`${CONFIG.whatsappMessage}\n\n`);
    
    // Ajouter les articles au message
    panier.forEach(item => {
        const produit = trouverProduitParId(item.id);
        const ligne = `- ${item.nom}${item.taille ? ` (Taille: ${item.taille})` : ''}: ${item.quantite} x ${item.prix} ${CONFIG.currency}\n`;
        message += encodeURIComponent(ligne);
    });
    
    // Ajouter le total
    const total = panier.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    message += encodeURIComponent(`\nTotal: ${total} ${CONFIG.currency}`);
    
    // Ajouter les informations de contact
    message += encodeURIComponent("\n\nMes coordonnées :\nNom : \nTéléphone : \nAdresse de livraison : ");
    
    // Ouvrir WhatsApp avec le message
    window.open(`https://wa.me/${CONFIG.phoneNumber}?text=${message}`, '_blank');
    
    // Vider le panier après la commande
    panier = [];
    sauvegarderPanier();
    mettreAJourPanier();
    
    // Fermer le panier
    fermerPanier();
}

// Afficher une notification
function afficherNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Afficher la notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Masquer et supprimer la notification après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Initialiser les animations au défilement
function setupScrollAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialiser l'application au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    init();
});

// Rendre les fonctions accessibles globalement pour les appels depuis le HTML
window.ajouterAuPanier = ajouterAuPanier;
window.supprimerDuPanier = supprimerDuPanier;
window.modifierQuantite = modifierQuantite;
window.validerCommande = validerCommande;
