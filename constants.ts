import { Product } from './types';

// THE DATA (COPIED EXACTLY AS REQUESTED)
const RAW_DATA = [
  // ROW 1
  { id: 1, name: "Kanchi Ruby Red", price: "₹15,000", specialty: "Pure Silk", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format" },
  { id: 2, name: "Dharmavaram Emerald", price: "₹12,500", specialty: "Golden Zari", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&auto=format" },
  { id: 3, name: "Banarasi Sapphire", price: "₹18,000", specialty: "Royal Weave", image: "https://images.unsplash.com/photo-1583391726247-bd7427895689?w=500&auto=format" },
  { id: 4, name: "Pochampally Ikat", price: "₹9,800", specialty: "Handcrafted", image: "https://images.unsplash.com/photo-1609357602737-78ac298a86f0?w=500&auto=format" },
  { id: 5, name: "Mysore Silk Rose", price: "₹11,200", specialty: "Traditional", image: "https://images.unsplash.com/photo-1610189012906-4783fdae3c29?w=500&auto=format" },
  // ROW 2
  { id: 6, name: "Kanchi Gold", price: "₹22,000", specialty: "Wedding Special", image: "https://images.unsplash.com/photo-1596205799863-14980a374665?w=500&auto=format" },
  { id: 7, name: "Dharmavaram Maroon", price: "₹14,000", specialty: "Heavy Border", image: "https://images.unsplash.com/photo-1618221649363-d14400490b79?w=500&auto=format" },
  { id: 8, name: "Paithani Purple", price: "₹25,500", specialty: "Peacock Motif", image: "https://images.unsplash.com/photo-1621640786029-2217e889d1d1?w=500&auto=format" },
  { id: 9, name: "Gadwal Silk", price: "₹8,500", specialty: "Lightweight", image: "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?w=500&auto=format" },
  { id: 10, name: "Tussar Silk", price: "₹7,200", specialty: "Natural Fiber", image: "https://images.unsplash.com/photo-1617113930975-f9c732335110?w=500&auto=format" },
  // ROW 3
  { id: 11, name: "Chanderi Glow", price: "₹6,400", specialty: "Classic Look", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=500&auto=format" },
  { id: 12, name: "Sambalpuri Red", price: "₹13,200", specialty: "Odisha Weave", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format" },
  { id: 13, name: "Uppada Silk", price: "₹19,500", specialty: "Fine Fabric", image: "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=500&auto=format" },
  { id: 14, name: "Kota Doria Silk", price: "₹5,800", specialty: "Transparent", image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?w=500&auto=format" },
  { id: 15, name: "Patola Luxury", price: "₹45,000", specialty: "Elite Collection", image: "https://images.unsplash.com/photo-1560457079-9a6532ccb118?w=500&auto=format" }
];

// Map the raw data to the Product interface
export const ALL_PRODUCTS: Product[] = RAW_DATA.map((p) => {
    // Determine category based on name keywords for type safety
    let category: Product['category'] = 'Kanchi';
    if (p.name.includes('Dharmavaram') || p.name.includes('Mysore')) category = 'Dharmavaram';
    else if (p.name.includes('Pochampally') || p.name.includes('Patola') || p.name.includes('Sambalpuri') || p.name.includes('Ikat')) category = 'Pochampally';
    
    return {
      id: p.id.toString(),
      name: p.name,
      specialty: p.specialty,
      // Parse the currency string (e.g., "₹15,000") into a number (15000)
      price: parseInt(p.price.replace(/[^0-9]/g, '')),
      image: p.image,
      category
    };
});