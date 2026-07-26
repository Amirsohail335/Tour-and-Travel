import dubai from "../../../assets/images/packages/hero-1.jpg";
import makkah from "../../../assets/images/packages/hero-1.jpg";
import kashmir from "../../../assets/images/packages/hero-1.jpg";
import bali from "../../../assets/images/packages/hero-1.jpg";
import thailand from "../../../assets/images/packages/hero-1.jpg";
import turkey from "../../../assets/images/packages/hero-1.jpg";

export const categories = ["All", "Hajj", "Umrah", "Domestic", "International"];

export const packages = [
  {
    id: 1,
    slug: "dubai-tour",
    title: "Dubai Tour",
    category: "International",
    duration: "5 Days / 4 Nights",
    price: "₹49,999",
    rating: 4.9,
    image: dubai,
    badge: "Popular",
    description: "Luxury Dubai city tour with hotel & sightseeing.",
  },
  {
    id: 2,
    slug: "gold-umrah",
    title: "Gold Umrah",
    category: "Umrah",
    duration: "10 Days",
    price: "₹89,999",
    rating: 5.0,
    image: makkah,
    badge: "Best Seller",
    description: "Complete Umrah package with visa, hotel and flights.",
  },
  {
    id: 3,
    slug: "kashmir",
    title: "Kashmir Delight",
    category: "Domestic",
    duration: "6 Days / 5 Nights",
    price: "₹18,999",
    rating: 4.8,
    image: kashmir,
    badge: "Trending",
    description: "Experience heaven on earth with premium stays.",
  },
  {
    id: 4,
    slug: "bali",
    title: "Bali Escape",
    category: "International",
    duration: "6 Days / 5 Nights",
    price: "₹54,999",
    rating: 4.9,
    image: bali,
    badge: "Hot",
    description: "Romantic beaches and beautiful resorts.",
  },
  {
    id: 5,
    slug: "thailand",
    title: "Thailand Tour",
    category: "International",
    duration: "5 Days",
    price: "₹39,999",
    rating: 4.7,
    image: thailand,
    badge: "Limited",
    description: "Bangkok and Pattaya tour package.",
  },
  {
    id: 6,
    slug: "turkey",
    title: "Turkey Tour",
    category: "International",
    duration: "7 Days",
    price: "₹74,999",
    rating: 4.9,
    image: turkey,
    badge: "Luxury",
    description: "Explore Istanbul and Cappadocia.",
  },
];
