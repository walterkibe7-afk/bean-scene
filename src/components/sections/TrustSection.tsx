import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Truck,
    title: "Free Worldwide Shipping",
    description: "On all orders over $150",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: RotateCcw,
    title: "Easy 30-Day Returns",
    description: "No questions asked guarantee",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: ShieldCheck,
    title: "100% Secure Payment",
    description: "Encryption and buyer protection",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Headphones,
    title: "24/7 Premium Support",
    description: "Direct line to our experts",
    color: "bg-purple-100 text-purple-600"
  }
];

const TrustSection = () => {
  return (
    <section className="py-20 bg-white border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className={`p-4 rounded-2xl shrink-0 ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;