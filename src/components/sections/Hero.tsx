import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden bg-background">
      {/* Background with modern abstract shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary border border-primary/10 text-xs font-semibold w-fit">
              <Sparkles className="h-3 w-3" />
              <span>New Summer Collection Out Now</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight text-foreground">
              Discover Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                Digital Universe
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Join millions of happy shoppers on GEBEYA. From trending fashion to the latest tech, find everything you need at prices you'll love.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="h-14 px-8 rounded-full text-lg shadow-lg hover:shadow-primary/20 transition-all">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg border-2">
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border mt-4">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold">50k+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Premium Products</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold">1M+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Happy Customers</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold">120+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Brands Worldwide</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] md:aspect-square">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/hero-banner-048d77aa-1776263630280.webp" 
                alt="Marketplace Hero" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Floating UI Elements */}
            <div className="absolute -top-6 -right-6 md:-right-12 z-20 bg-white p-4 rounded-xl shadow-xl border border-border flex items-center gap-3 animate-bounce shadow-primary/10">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Fast Growing</p>
                <p className="text-sm font-bold">98% Satisfaction</p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 md:-left-12 z-20 bg-white p-4 rounded-xl shadow-xl border border-border flex items-center gap-3 shadow-primary/10">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Secure</p>
                <p className="text-sm font-bold">Buyer Protection</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;