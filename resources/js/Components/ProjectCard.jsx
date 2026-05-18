import React from "react";

export default function ProjectCard({ project }) {
    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 group shadow-lg">
            <div className="overflow-hidden h-48 bg-slate-950">
                <img 
                    src={project.thumbnail_url} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                
                {/* Link Aksi */}
                <div className="flex gap-4 text-xs font-semibold">
                    {project.project_url && (
                        <a href={project.project_url} target="_blank" className="text-blue-400 hover:underline">🌐 Live Demo</a>
                    )}
                    {project.repository_url && (
                        <a href={project.repository_url} target="_blank" className="text-emerald-400 hover:underline">💻 GitHub</a>
                    )}
                </div>
            </div>
        </div>
    );
}