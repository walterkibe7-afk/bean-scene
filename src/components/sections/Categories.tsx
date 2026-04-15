import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Fashion",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/fashion-category-bf090c0a-1776263631012.webp",
    count: "12k+ items",
    color: "bg-orange-50"
  },
  {
    title: "Electronics",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/electronics-category-a1f34c70-1776263629005.webp",
    count: "5k+ items",
    color: "bg-blue-50"
  },
  {
    title: "Home Decor",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/home-category-ed3241a2-1776263631284.webp",
    count: "8k+ items",
    color: "bg-green-50"
  },
  {
    title: "Beauty",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/beauty-category-3e86cf2b-1776263631301.webp",
    count: "4k+ items",
    color: "bg-pink-50"
  },
  {
    title: "Groceries",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/grocery-category-65105e22-1776263631257.webp",
    count: "3k+ items",
    color: "bg-emerald-50"
  }
];

const Categories = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Shop by Category</h2>
            <p className="text-muted-foreground">Explore our curated collections across different categories.</p>
          </div>
          <a href="#" className="flex items-center gap-2 text-sm font-bold text-primary hover:underline transition-all">
            View All Categories <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500`}
            >
              <img 
                src={category.image} 
                alt={category.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold mb-1">{category.title}</h3>
                <p className="text-white/70 text-sm">{category.count}</p>
                <div className="mt-4 w-10 h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;