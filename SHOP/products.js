// Tirana Sports Club product data
const products = [
    {
        id: 1,
        name: "Tirana Pro Training Jersey",
        description: "Premium performance jersey with moisture-wicking technology and embroidered TSC crest. Designed for intense training sessions.",
        price: 4500,
        image: "training-jersey.jpg",
        category: "training",
        badge: {
            type: "badge-new",
            text: "New"
        }
    },
    {
        id: 2,
        name: "Capital City Match Jersey",
        description: "Official match jersey featuring Tirana's colors and modern athletic cut. Perfect for game day or street style.",
        price: 5200,
        image: "assets/images/match-jersey.jpg",
        category: "jersey",
        badge: {
            type: "badge-limited",
            text: "Limited"
        }
    },
    {
        id: 3,
        name: "Dajti Mountain Hoodie",
        description: "Premium cotton blend hoodie inspired by Tirana's iconic mountain. Perfect for training recovery or casual wear.",
        price: 3800,
        image: "assets/images/hoodie.jpg",
        category: "lifestyle",
        badge: {
            type: "badge-sale",
            text: "Sale"
        }
    },
    {
        id: 4,
        name: "Skanderbeg Training Shorts",
        description: "Performance shorts with quick-dry fabric and secure pockets. Named after Albania's national hero.",
        price: 2800,
        image: "assets/images/training-shorts.jpg",
        category: "training"
    },
    {
        id: 5,
        name: "Eagle Legacy Jacket",
        description: "Water-resistant training jacket with Albanian eagle inspiration. Technical fabric with premium finish.",
        price: 6200,
        image: "assets/images/training-jacket.jpg",
        category: "training",
        badge: {
            type: "badge-new",
            text: "New"
        }
    },
    {
        id: 6,
        name: "Tirana Street Tee",
        description: "Premium cotton tee with minimalist TSC logo. The essential piece for everyday Albanian style.",
        price: 2200,
        image: "assets/images/street-tee.jpg",
        category: "lifestyle"
    },
    {
        id: 7,
        name: "Goalkeeper Pro Jersey",
        description: "Professional goalkeeper jersey with enhanced grip and flexibility. For those who protect the goal.",
        price: 4800,
        image: "assets/images/gk-jersey.jpg",
        category: "jersey"
    },
    {
        id: 8,
        name: "Albanian Spirit Cap",
        description: "Structured cap with TSC branding and Albanian flag colors. Protect from sun, represent with pride.",
        price: 1800,
        image: "assets/images/cap.jpg",
        category: "lifestyle"
    },
    {
        id: 9,
        name: "Performance Socks (3-Pack)",
        description: "Elite sports socks with compression support and moisture management. Essential for every athlete.",
        price: 1500,
        image: "assets/images/socks.jpg",
        category: "training"
    },
    {
        id: 10,
        name: "Club Backpack",
        description: "Durable multi-compartment backpack with laptop sleeve and shoe compartment. Your training essential.",
        price: 3500,
        image: "assets/images/backpack.jpg",
        category: "lifestyle",
        badge: {
            type: "badge-sale",
            text: "Sale"
        }
    },
    {
        id: 11,
        name: "Warm-Up Track Pants",
        description: "Technical track pants with tapered fit and moisture-wicking fabric. Perfect for pre-game preparation.",
        price: 3200,
        image: "assets/images/track-pants.jpg",
        category: "training"
    },
    {
        id: 12,
        name: "Heritage Scarf",
        description: "Premium wool blend scarf with TSC patterns and Albanian motifs. Show your club pride in style.",
        price: 2500,
        image: "assets/images/scarf.jpg",
        category: "lifestyle"
    }
];

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Function to get all products
function getAllProducts() {
    return products;
}

// Function to get products by category
function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}