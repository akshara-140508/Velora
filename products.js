
const products = [

    // FURNITURE

    {
        id: 1,
        name: "Modern Lounge Chair",
        category: "Furniture",
        price: 12999,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600",
        description: "A comfortable contemporary lounge chair."
    },
    {
        id: 2,
        name: "Nordic Wooden Coffee Table",
        category: "Furniture",
        price: 8499,
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
        description: "A minimalist wooden coffee table."
    },
    {
        id: 3,
        name: "Luxury Accent Sofa",
        category: "Furniture",
        price: 45999,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
        description: "An elegant sofa for modern living spaces."
    },
    {
        id: 4,
        name: "Minimal Bedside Table",
        category: "Furniture",
        price: 6999,
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
        description: "A compact bedside table with a timeless design."
    },
    {
        id: 5,
        name: "Contemporary Dining Chair",
        category: "Furniture",
        price: 5499,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
        description: "A stylish chair for your dining area."
    },
    {
        id: 6,
        name: "Classic Wooden Bookshelf",
        category: "Furniture",
        price: 15999,
        image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600",
        description: "A functional bookshelf with a natural finish."
    },

    // LIGHTING

    {
        id: 7,
        name: "Ceramic Table Lamp",
        category: "Lighting",
        price: 3299,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A warm and elegant ceramic table lamp."
    },
    {
        id: 8,
        name: "Modern Pendant Light",
        category: "Lighting",
        price: 5999,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A contemporary pendant light for your home."
    },
    {
        id: 9,
        name: "Golden Floor Lamp",
        category: "Lighting",
        price: 8999,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A sophisticated floor lamp with a golden finish."
    },
    {
        id: 10,
        name: "Minimal Wall Sconce",
        category: "Lighting",
        price: 2499,
        image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600",
        description: "A subtle wall light for a relaxing atmosphere."
    },
    {
        id: 11,
        name: "Glass Globe Lamp",
        category: "Lighting",
        price: 4199,
        image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?w=600",
        description: "A decorative glass globe lamp."
    },
    {
        id: 12,
        name: "Sculptural Ceiling Light",
        category: "Lighting",
        price: 7499,
        image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600",
        description: "A statement ceiling light for modern interiors."
    },

    // DECOR

    {
        id: 13,
        name: "Ceramic Flower Vase",
        category: "Decor",
        price: 1499,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
        description: "A handcrafted-style ceramic decorative vase."
    },
    {
        id: 14,
        name: "Abstract Wall Art",
        category: "Decor",
        price: 2799,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
        description: "An artistic statement piece for your walls."
    },
    {
        id: 15,
        name: "Decorative Ceramic Bowl",
        category: "Decor",
        price: 999,
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600",
        description: "A simple decorative bowl for your living room."
    },
    {
        id: 16,
        name: "Marble Table Ornament",
        category: "Decor",
        price: 1899,
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
        description: "A refined decorative accent for your home."
    },
    {
        id: 17,
        name: "Decorative Mirror",
        category: "Decor",
        price: 4999,
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600",
        description: "A modern mirror that enhances your interiors."
    },
    {
        id: 18,
        name: "Sculptural Table Decor",
        category: "Decor",
        price: 2199,
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600",
        description: "An artistic accent for shelves and tables."
    },

    // SOFT FURNISHINGS

    {
        id: 19,
        name: "Linen Cushion Cover",
        category: "Soft Furnishings",
        price: 899,
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
        description: "A soft neutral cushion cover."
    },
    {
        id: 20,
        name: "Premium Cotton Bedsheet",
        category: "Soft Furnishings",
        price: 2499,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
        description: "A comfortable cotton bedsheet for everyday use."
    },
    {
        id: 21,
        name: "Textured Area Rug",
        category: "Soft Furnishings",
        price: 4999,
        image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600",
        description: "A textured rug that adds warmth to your room."
    },
    {
        id: 22,
        name: "Luxury Throw Blanket",
        category: "Soft Furnishings",
        price: 1999,
        image: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=600",
        description: "A soft throw blanket for your sofa."
    },
    {
        id: 23,
        name: "Elegant Window Curtains",
        category: "Soft Furnishings",
        price: 2999,
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=600",
        description: "Elegant curtains for a peaceful interior."
    },
    {
        id: 24,
        name: "Decorative Table Runner",
        category: "Soft Furnishings",
        price: 1199,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
        description: "A beautiful table runner for your dining space."
    }

];
