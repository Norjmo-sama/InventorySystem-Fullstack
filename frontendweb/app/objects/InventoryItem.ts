export interface InventoryItem {
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
  sku: string;
  price: number;
  stockQuantity: number;
  availableMedium?: "Online" | "In Store";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const mockInventoryItems = [
  {
    id: 1,
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with USB receiver",
    imageUrl: "https://example.com/mouse.jpg",
    sku: "WM-1001",
    price: 19.99,
    stockQuantity: 150,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard",
    imageUrl: "https://example.com/keyboard.jpg",
    sku: "MK-1002",
    price: 79.99,
    stockQuantity: 75,
    availableMedium: "In Store",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    name: "HD Monitor",
    description: "24-inch full HD monitor",
    imageUrl: "https://example.com/monitor.jpg",
    sku: "HM-1003",
    price: 149.99,
    stockQuantity: 40,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 4,
    name: "USB-C Cable",
    description: "Fast charging USB-C cable",
    imageUrl: "https://example.com/cable.jpg",
    sku: "UC-1004",
    price: 9.99,
    stockQuantity: 300,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 5,
    name: "Laptop Stand",
    description: "Adjustable aluminum laptop stand",
    imageUrl: "https://example.com/stand.jpg",
    sku: "LS-1005",
    price: 29.99,
    stockQuantity: 120,
    availableMedium: "In Store",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with deep bass",
    imageUrl: "https://example.com/speaker.jpg",
    sku: "BS-1006",
    price: 49.99,
    stockQuantity: 60,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 7,
    name: "External Hard Drive",
    description: "1TB USB 3.0 external hard drive",
    imageUrl: "https://example.com/hdd.jpg",
    sku: "EH-1007",
    price: 64.99,
    stockQuantity: 85,
    availableMedium: "In Store",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 8,
    name: "Webcam",
    description: "1080p HD webcam for streaming",
    imageUrl: "https://example.com/webcam.jpg",
    sku: "WC-1008",
    price: 39.99,
    stockQuantity: 95,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 9,
    name: "Gaming Headset",
    description: "Surround sound gaming headset with mic",
    imageUrl: "https://example.com/headset.jpg",
    sku: "GH-1009",
    price: 59.99,
    stockQuantity: 70,
    availableMedium: "In Store",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 10,
    name: "Smartphone Stand",
    description: "Adjustable desk stand for smartphones",
    imageUrl: "https://example.com/phone-stand.jpg",
    sku: "SS-1010",
    price: 14.99,
    stockQuantity: 200,
    availableMedium: "Online",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];