'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { projects } from '../data';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="md:w-2/3">
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-6 text-black dark:text-white">
            Selected Work
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            A showcase of our recent collaborations with visionary brands.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`group block cursor-pointer ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
          >
            {/* next/image with fill — parent must be position:relative */}
            <div className="relative overflow-hidden rounded-3xl mb-6 bg-gray-200 dark:bg-gray-800 aspect-[4/3] border border-gray-300 dark:border-gray-700">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 dark:opacity-80 group-hover:opacity-100"
              />
            </div>
            <div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">
                {project.category}
              </span>
              <h3 className="text-2xl font-semibold text-black dark:text-white">
                {project.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
