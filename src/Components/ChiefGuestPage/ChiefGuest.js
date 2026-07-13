import React from 'react';
import { motion } from 'framer-motion';
import image from "./image.png"
const ChiefGuest = () => {
  return (
    <section className="py-16 px-4 w-full flex justify-center items-center bg-transparent">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-5xl w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/50 overflow-hidden flex flex-col lg:flex-row relative group"
      >
        {/* Subtle Ambient Glow Effect Behind the Card */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-15 transition duration-1000 group-hover:duration-300 -z-10"></div>

        {/* Photo Section */}
        <div className="lg:w-2/5 relative overflow-hidden bg-gradient-to-br from-slate-50 to-gray-200 p-10 flex justify-center items-center">
          {/* Decorative Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative z-10 w-56 h-56 md:w-64 md:h-64 rounded-full p-2 bg-white/40 backdrop-blur-md shadow-2xl border border-white/70"
          >
            <img 
              // Replace with the actual image path
              src={image} 
              alt="Dr. Basavanand M. Dodamani" 
              className="w-full h-full object-cover rounded-full shadow-inner"
            />
            {/* Glossy Highlight Overlay */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-white/50 pointer-events-none"></div>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-center bg-white/60 backdrop-blur-md z-10">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-5"
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-blue-800 bg-blue-100/80 shadow-sm border border-blue-200/50 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
              Chief Guest
            </span>
          </motion.div>
          
          {/* Name */}
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-3 tracking-tight drop-shadow-sm"
          >
            Dr. Basavanand M. Dodamani
          </motion.h2>
          
          {/* Affiliation details */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mb-6 space-y-1"
          >
            <h3 className="text-xl font-semibold text-slate-700 leading-snug">
              Professor, Department of Water Resources and Ocean Engineering
            </h3>
            <p className="text-md text-slate-500 font-medium">
              National Institute of Technology Karnataka, Surathkal – 575 025
            </p>
          </motion.div>
          
          {/* Animated Divider */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full mb-6"
          ></motion.div>
          
          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-slate-600 text-[1.05rem] leading-relaxed text-justify font-normal"
          >
            Dr. Basavanand M. Dodamani is a highly esteemed academic and researcher, renowned for his extensive contributions to water resources and ocean engineering. With a rich history of fostering sustainable civil engineering practices, his work emphasizes innovative, real-world solutions for modern infrastructure challenges. We are immensely honored to welcome him to share his expertise and guide the pivotal conversations at this conference.
          </motion.p>
        </div>
        
      </motion.div>
    </section>
  );
};

export default ChiefGuest;