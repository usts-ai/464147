export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discount?: number;
  image: string;
  description: string;
  rating: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Pommes Bio Gala",
    category: "Fruits",
    price: 3.49,
    discount: 0,
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=2070&auto=format&fit=crop",
    description: "Pommes bio de qualité supérieure. Produites localement sans pesticides.",
    rating: 4.8,
    inStock: true,
  },
  {
    id: "2",
    name: "Yaourt Nature Bio",
    category: "Produits Laitiers",
    price: 2.99,
    discount: 0.5,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=2487&auto=format&fit=crop",
    description: "Yaourt crémeux à base de lait bio entier. Sans conservateurs.",
    rating: 4.5,
    inStock: true,
  },
  {
    id: "3",
    name: "Pain Complet Artisanal",
    category: "Boulangerie",
    price: 2.49,
    discount: 0,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop",
    description: "Pain complet artisanal préparé chaque jour avec des ingrédients locaux.",
    rating: 4.7,
    inStock: true,
  },
  {
    id: "4",
    name: "Huile d'Olive Extra Vierge",
    category: "Épicerie",
    price: 9.99,
    discount: 2,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=2486&auto=format&fit=crop",
    description: "Huile d'olive extra vierge pressée à froid. Origine Provence.",
    rating: 4.9,
    inStock: true,
  },
  {
    id: "5",
    name: "Filet de Saumon Frais",
    category: "Poissonnerie",
    price: 15.99,
    discount: 0,
    image: "https://images.unsplash.com/photo-1499125562588-29fb8a56b5d5?q=80&w=2489&auto=format&fit=crop",
    description: "Filet de saumon frais pêché en mer. Qualité supérieure.",
    rating: 4.6,
    inStock: true,
  },
  {
    id: "6",
    name: "Tomates Cerises Bio",
    category: "Légumes",
    price: 2.99,
    discount: 0,
    image: "https://images.unsplash.com/photo-1592924357229-f9d7d993d610?q=80&w=2487&auto=format&fit=crop",
    description: "Tomates cerises cultivées en agriculture biologique. Sucrées et parfumées.",
    rating: 4.4,
    inStock: true,
  },
  {
    id: "7",
    name: "Chocolat Noir 85%",
    category: "Confiserie",
    price: 3.49,
    discount: 0.5,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=2425&auto=format&fit=crop",
    description: "Tablette de chocolat noir intense à 85% de cacao. Commerce équitable.",
    rating: 4.7,
    inStock: true,
  },
  {
    id: "8",
    name: "Café Arabica Moulu",
    category: "Boissons",
    price: 6.99,
    discount: 1,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2487&auto=format&fit=crop",
    description: "Café arabica moulu, torréfaction artisanale. Notes fruitées et douces.",
    rating: 4.8,
    inStock: true,
  },
];

export const categories = [
  "Tous",
  "Fruits",
  "Légumes", 
  "Boulangerie",
  "Produits Laitiers",
  "Épicerie",
  "Poissonnerie",
  "Confiserie",
  "Boissons"
];

export interface CartItem extends Product {
  quantity: number;
}
