import customSuitsImage from '../assets/category-suits.svg';
import ethnicWearImage from '../assets/category-ethnic.svg';
import ladiesWearImage from '../assets/category-ladies-wear.svg';
import handmadeDressesImage from '../assets/category-dresses.svg';
import essentialsImage from '../assets/category-essentials.svg';

export const CATEGORIES = [
  {
    id: 'custom-suits',
    name: 'Custom Suits',
    description: 'Tailored to your measurements',
    image: customSuitsImage,
    featured: true,
  },
  {
    id: 'kurtas-ethnic',
    name: 'Kurtas & Ethnic',
    description: 'Handcrafted ethnic elegance',
    image: ethnicWearImage,
    featured: true,
  },
  {
    id: 'ladies-wear',
    name: 'Ladies Wear',
    description: 'Contemporary & classic styles',
    image: ladiesWearImage,
    featured: true,
  },
  {
    id: 'handmade-dresses',
    name: 'Handmade Dresses',
    description: 'Artisan-crafted gowns & dresses',
    image: handmadeDressesImage,
    featured: true,
  },
  {
    id: 'womens-essentials',
    name: "Women's Essentials",
    description: 'Everyday luxury accessories',
    image: essentialsImage,
    featured: true,
  },
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

export const getCategoryLink = (name) => `/shop?category=${encodeURIComponent(name)}`;

export const ITEMS_PER_PAGE = 8;
