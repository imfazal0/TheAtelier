// seedProducts.js

import {
  collection,
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebase/config";

// 👉 You will import your db here
// import { db } from "../firebase";

const products = [
  {
    id: "wireless-headphones",
    name: "Wireless Bluetooth Headphones",
    description: "High-quality over-ear headphones with noise cancellation.",
    price: 1999,
    stock: 25,
    category: "electronics",
    images: [
      "https://picsum.photos/300?random=1",
      "https://picsum.photos/300?random=101"
    ],
    rating: 4.5,
    reviewsCount: 120,
    tags: ["wireless", "bluetooth", "audio", "headphones"],
    dimensions: {
      width: 18,
      height: 20,
      depth: 8,
      weight: 250
    },
    specifications: {
      brand: "SoundMax",
      material: "Plastic",
      color: "Black"
    }
  },
  {
    id: "gaming-mouse",
    name: "Gaming Mouse RGB",
    description: "Ergonomic gaming mouse with RGB lighting.",
    price: 799,
    stock: 40,
    category: "electronics",
    images: [
      "https://picsum.photos/300?random=2",
      "https://picsum.photos/300?random=102"
    ],
    rating: 4.6,
    reviewsCount: 210,
    tags: ["gaming", "mouse", "rgb"],
    dimensions: {
      width: 7,
      height: 12,
      depth: 4,
      weight: 120
    },
    specifications: {
      brand: "GamePro",
      material: "Plastic",
      color: "Black"
    }
  },
  {
    id: "smart-watch",
    name: "Smart Watch Series 7",
    description: "Fitness smartwatch with heart rate tracking.",
    price: 3499,
    stock: 18,
    category: "electronics",
    images: [
      "https://picsum.photos/300?random=3",
      "https://picsum.photos/300?random=103"
    ],
    rating: 4.3,
    reviewsCount: 95,
    tags: ["watch", "fitness", "smart"],
    dimensions: {
      width: 4,
      height: 4,
      depth: 1,
      weight: 50
    },
    specifications: {
      brand: "TechTime",
      material: "Aluminium",
      color: "Silver"
    }
  },
  {
    id: "yoga-mat",
    name: "Yoga Mat",
    description: "Anti-slip yoga mat for workouts.",
    price: 699,
    stock: 45,
    category: "fitness",
    images: [
      "https://picsum.photos/300?random=4",
      "https://picsum.photos/300?random=104"
    ],
    rating: 4.3,
    reviewsCount: 130,
    tags: ["fitness", "yoga", "exercise"],
    dimensions: {
      width: 60,
      height: 180,
      depth: 1,
      weight: 800
    },
    specifications: {
      brand: "FitFlex",
      material: "Foam",
      color: "Purple"
    }
  },
  {
    id: "laptop-backpack",
    name: "Laptop Backpack",
    description: "Durable backpack with laptop compartment.",
    price: 999,
    stock: 35,
    category: "accessories",
    images: [
      "https://picsum.photos/300?random=5",
      "https://picsum.photos/300?random=105"
    ],
    rating: 4.4,
    reviewsCount: 150,
    tags: ["backpack", "laptop", "travel"],
    dimensions: {
      width: 30,
      height: 45,
      depth: 15,
      weight: 600
    },
    specifications: {
      brand: "CarryPro",
      material: "Polyester",
      color: "Grey"
    }
  },
  {
    id: "electric-kettle",
    name: "Electric Kettle",
    description: "Fast boiling electric kettle.",
    price: 1199,
    stock: 19,
    category: "home",
    images: [
      "https://picsum.photos/300?random=6",
      "https://picsum.photos/300?random=106"
    ],
    rating: 4.2,
    reviewsCount: 140,
    tags: ["kitchen", "kettle", "electric"],
    dimensions: {
      width: 20,
      height: 25,
      depth: 20,
      weight: 1000
    },
    specifications: {
      brand: "HeatQuick",
      material: "Steel",
      color: "Silver"
    }
  }
];


// 🚀 MAIN FUNCTION

export const uploadProducts = async () => {
  try {
    const colRef = collection(db, "products");

    for (let product of products) {
      const docRef = doc(colRef, product.id);

      await setDoc(docRef, {
        ...product,
        createdAt: serverTimestamp()
      });
    }

    console.log("✅ Products uploaded successfully");
  } catch (error) {
    console.error("❌ Upload failed:", error);
  }
};