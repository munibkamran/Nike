import React from "react";
import { motion } from "framer-motion";

const AnimatedIcon = ({ isActive, children }) => {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{
        scale: isActive ? 1.18 : 1,   
        y: isActive ? -2 : 0,         
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
      }}
      className="flex flex-col items-center justify-center w-full text-center" 
    >
      {children}
    </motion.div>
  );
};

export default AnimatedIcon;
