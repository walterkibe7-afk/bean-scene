import { Star, ShoppingCart, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: "$299.00",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
    badge: "Bestseller",
    category: "Electronics"
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: "$149.00",
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop",
    badge: "Sale -20%",
    category: "Accessories"
  },
  {
    id: 3,
    name: "Smart Fitness Tracker",
    price: "$89.00",
    rating: 4.7,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=600&auto=format&fit=crop",
    category: "Tech"
  },
  {
    id: 4,
    name: "Professional Camera Lens",
    price: "$899.00",
    rating: 5.0,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=600&auto=format&fit=crop",
    badge: "New",
    category: "Photography"
  },
  {
    id: 5,
    name: "Eco-Friendly Water Bottle",
    price: "$35.00",
    rating: 4.6,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1602143303410-7199d1145650?q=80&w=600&auto=format&fit=crop",
    category: "Lifestyle"
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    price: "$120.00",
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1608156639585-34052e81c99f?q=80&w=600&auto=format&fit=crop",
    badge: "Popular",
    category: "Electronics"
  },
  {
    id: 7,
    name: "Canvas Travel Backpack",
    price: "$75.00",
    rating: 4.5,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    category: "Fashion"
  },
  {
    id: 8,
    name: "Modern Table Lamp",
    price: "$59.00",
    rating: 4.7,
    reviews: 68,
    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=600&auto=format&fit=crop",
    category: "Home"
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-3 py-1 text-primary border-primary/20">Trending Now</Badge>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Our Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Discover our selection of top-rated items, handpicked for quality and style.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="group border-none shadow-none bg-transparent overflow-hidden h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-white mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {product.badge && (
                    <Badge className="absolute top-4 left-4 font-bold bg-primary text-primary-foreground shadow-sm">
                      {product.badge}
                    </Badge>
                  )}

                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity rounded-full hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>

                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button size="sm" className="rounded-full shadow-lg">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-9 w-9">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <CardContent className="p-0 flex-grow">
                  <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wider">{product.category}</p>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors cursor-pointer line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-bold ml-1 text-foreground">{product.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                  </div>
                </CardContent>
                
                <CardFooter className="p-0 pt-2 flex items-center justify-between mt-auto">
                  <span className="text-xl font-black">{product.price}</span>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" className="rounded-full px-12 h-14 border-2 font-bold">
            Explore More Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;