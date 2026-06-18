'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, DollarSign, ArrowRight, CheckCircle, Clock, TrendingUp, FolderKanban } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { projects, projectStats } from '@/data/projects';

const statusConfig = {
  completed: { label: 'Completed', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' },
  'in-progress': { label: 'In Progress', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' },
  planned: { label: 'Planned', color: 'bg-amber-500', textColor: 'text-amber-600', bgColor: 'bg-amber-50' },
};

export function Projects() {
  return (
    <section id="projects" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-grid-pattern" />

      <div className="container-padding mx-auto max-w-7xl relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-badge mb-6">Our Projects</span>
          <h2 className="text-primary mb-6">
            Building Landmarks
            <span className="text-gradient block mt-2">Across the Kingdom</span>
          </h2>
          <p className="text-body-lg text-gray-600">
            A portfolio of landmark projects showcasing our expertise across
            multiple sectors and our commitment to excellence.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16"
        >
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <FolderKanban className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-3xl font-bold text-primary">{projectStats.total}</div>
            <div className="text-sm text-gray-500">Total Projects</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-green-600">{projectStats.completed}</div>
            <div className="text-sm text-gray-500">Completed</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-blue-600">{projectStats.inProgress}</div>
            <div className="text-sm text-gray-500">In Progress</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <TrendingUp className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-amber-600">{projectStats.planned}</div>
            <div className="text-sm text-gray-500">Planned</div>
          </div>
          <div className="bg-secondary/10 rounded-2xl p-6 text-center border border-secondary/20 col-span-2 md:col-span-1">
            <DollarSign className="w-8 h-8 text-secondary mx-auto mb-2" />
            <div className="text-xl font-bold text-secondary">{projectStats.totalValue}</div>
            <div className="text-sm text-gray-600">Total Value</div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const config = statusConfig[project.status];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Status Badge */}
                  <div className={cn(
                    "absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold",
                    config.bgColor, config.textColor
                  )}>
                    {config.label}
                  </div>

                  {/* Sector Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-primary">
                    {project.sector}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-heading-sm text-primary mb-2">{project.name}</h3>

                  <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {project.value}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.highlights.slice(0, 2).map((highlight) => (
                      <span
                        key={highlight}
                        className="px-2 py-1 bg-primary/5 rounded-md text-xs text-gray-600"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 py-2 text-secondary font-semibold text-sm hover:bg-secondary/5 rounded-xl transition-colors group/btn">
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <button className="btn-primary">
            View All Projects
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
