export interface Specialty {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  span?: string;
}

export const CONTACT_INFO = {
  phoneDisplay: "1 614-942-9105",
  phoneHref: "tel:16149429105",
  email: "duabakery24@gmail.com",
  emailHref: "mailto:duabakery24@gmail.com",
  instagramHandle: "@duabakery_",
  instagramUrl: "https://www.instagram.com/duabakery_/",
  facebookName: "DuaBakery",
  facebookUrl: "https://www.facebook.com/DuaBakery/",
  location: "Columbus, Ohio",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Specialties", href: "#specialties" },
  { label: "Gallery", href: "#gallery" },
  { label: "Find Us", href: "#find-us" },
  { label: "Contact", href: "#contact" },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: "ube-cheesecake",
    title: "Ube Cheesecake",
    category: "Signature Highlight",
    description:
      "A visually striking purple ube cheesecake inspired by Dua Bakery's signature purple branding and social media creations.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    featured: true,
  },
  {
    id: "custom-cheesecakes",
    title: "Custom Cheesecakes",
    category: "Artisan Baked",
    description:
      "Beautifully crafted cheesecakes for celebrations, gatherings, and everyday indulgence.",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "albanian-desserts",
    title: "Traditional Albanian Desserts",
    category: "Heritage Sweets",
    description:
      "A taste of traditional sweets inspired by Albanian baking.",
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "greek-desserts",
    title: "Greek Desserts",
    category: "Classic Sharing",
    description:
      "Classic Greek-inspired treats made for sharing.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "custom-cakes",
    title: "Custom Cakes",
    category: "Celebrations",
    description:
      "Sweet creations for birthdays, special occasions, and celebrations.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mini-pastries",
    title: "Mini Pastries",
    category: "Dessert Tables",
    description:
      "Bite-sized treats perfect for parties, events, and dessert tables.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Specialty Cheesecakes",
    category: "Cheesecakes",
    image:
      "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=900&q=80",
    span: "md:row-span-2",
  },
  {
    id: "g2",
    title: "Assorted Mini Pastries",
    category: "Pastries",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g3",
    title: "Celebration Cake",
    category: "Custom Cakes",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g4",
    title: "Albanian & Greek Inspiration",
    category: "Traditional",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g5",
    title: "Seasonal Creations",
    category: "Special Orders",
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=900&q=80",
  },
];

export const SOCIAL_POSTS = [
  {
    id: "s1",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    alt: "Berry and lavender-inspired dessert showcase",
  },
  {
    id: "s2",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
    alt: "Freshly styled cheesecake slice",
  },
  {
    id: "s3",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
    alt: "Artisan mini pastries assortment",
  },
  {
    id: "s4",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    alt: "Custom celebration cake",
  },
];

export const FARMERS_MARKETS = [
  {
    name: "Worthington Farmers Market",
    city: "Columbus, Ohio area",
    note: "Check our social media for current market dates, schedules, and availability.",
  },
  {
    name: "Grandview Heights Farmers Market",
    city: "Columbus, Ohio area",
    note: "Check our social media for current market dates, schedules, and availability.",
  },
];