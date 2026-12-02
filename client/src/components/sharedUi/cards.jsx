import React from "react";
import { motion } from "motion/react";
export function FeaturesCard({ description, imgAlt, title, imgSrc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="card rounded-2xl p-3 my-5 mx-2 bg-primary shadow-2xl shadow-charcoal-700"
    >
      <h3 className="card__title text-accent text-2xl mx-1 mb-2">{title}</h3>
      <div className="img__cont mb-2">
        <img src={imgSrc} className="w-full h-40 rounded-2xl" alt={imgAlt} />
      </div>
      <p className="text-lg">{description}</p>
    </motion.div>
  );
}
