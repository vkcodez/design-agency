'use client';

import { motion } from 'motion/react';
import { services } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-20 md:w-2/3">
        <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-6 text-black dark:text-white">Our Expertise</h2>
        <p className="text-xl text-gray-700 dark:text-gray-300">
          We bring a multidisciplinary approach to every project, ensuring every touchpoint is perfectly crafted.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group p-8 md:p-12 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-gray-200 dark:bg-gray-800 rounded-full mb-8 border border-gray-300 dark:border-gray-700 group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-colors">
              <service.icon size={20} />
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-black dark:text-white">{service.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
