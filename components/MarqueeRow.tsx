import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface MarqueeRowProps {
  products: Product[];
  direction?: 'left' | 'right';
  speed?: number;
  onAddToCart: (product: Product) => void;
  title: string;
}

export const MarqueeRow: React.FC<MarqueeRowProps> = ({ 
  products, 
  direction = 'left', 
  speed = 1,
  onAddToCart,
  title
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  
  // We duplicate products to create the infinite effect
  const duplicatedProducts = [...products, ...products, ...products];

  const baseX = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useAnimationFrame((t, delta) => {
    if (!containerRef.current || !scrollerRef.current) return;

    // Only move automatically if not interacting
    if (!isHovered && !isDragging) {
      const moveBy = direction === 'left' ? -speed : speed;
      // Adjust for delta time to be frame-rate independent
      const moveDistance = (moveBy * (delta / 16)); 
      baseX.set(baseX.get() + moveDistance);
    }

    // Infinite Loop Logic
    const contentWidth = scrollerRef.current.scrollWidth / 3; // divided by 3 because we tripled the content
    
    if (direction === 'left') {
      if (baseX.get() <= -contentWidth) {
        baseX.set(0);
      }
    } else {
      // If we supported right direction
      if (baseX.get() >= 0) {
        baseX.set(-contentWidth);
      }
    }
  });

  return (
    <div className="w-full py-8 border-b border-royal-gold/20 relative overflow-hidden group bg-stone-50">
      <h3 className="absolute top-2 left-8 z-10 text-royal-red font-display font-bold text-xl uppercase tracking-widest bg-stone-50/80 backdrop-blur-sm px-2 py-1 rounded border border-royal-gold/30">
        {title} Collection
      </h3>
      
      <div 
        ref={containerRef} 
        className="w-full overflow-hidden relative cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          ref={scrollerRef}
          className="flex space-x-6 w-max px-4 pt-10 pb-4"
          style={{ x: baseX }}
          {...({
            drag: "x",
            dragConstraints: containerRef, // Rough constraint, visual reset handles the loop
            onDragStart: () => setIsDragging(true),
            onDragEnd: () => setIsDragging(false)
          } as any)}
        >
          {duplicatedProducts.map((product, idx) => (
            <div 
              key={`${product.id}-${idx}`}
              className="relative w-64 md:w-80 flex-shrink-0 bg-white shadow-lg rounded-t-xl overflow-hidden border border-stone-200 transform transition-transform hover:scale-105 duration-300"
            >
              <div className="h-80 overflow-hidden relative group/image">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                   <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="bg-royal-gold text-white px-6 py-2 rounded-full font-serif flex items-center gap-2 hover:bg-amber-600 transition-colors shadow-lg transform translate-y-4 group-hover/image:translate-y-0 duration-300"
                   >
                     <Plus size={18} /> Add to Cart
                   </button>
                </div>
              </div>
              
              <div className="p-4 border-t-4 border-royal-gold">
                <h4 className="font-display font-bold text-royal-red text-lg truncate">{product.name}</h4>
                <p className="text-stone-500 text-xs italic mb-2">{product.specialty}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-serif text-xl font-bold text-stone-800">₹{product.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};