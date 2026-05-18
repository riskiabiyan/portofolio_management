import React from "react";

export default function ProjectCardHorizontal({ project }) {
    return (
        <div className="bg-slate-800/30 rounded-xl overflow-hidden border border-slate-800 p-4 flex flex-col sm:flex-row gap-4 transition-all duration-300 hover:border-blue-500 hover:bg-slate-800/50 hover:shadow-lg hover:shadow-blue-500/10">
            
            {/* Foto Thumbnail di sebelah kiri */}
            <div className="w-full sm:w-44 h-32 bg-slate-950 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                    src={project.thumbnail_url} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Informasi Detail di sebelah kanan */}
            <div className="flex flex-col justify-between flex-grow space-y-2">
                <div>
                    <h3 className="text-md font-bold text-white leading-tight">{project.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                        {project.description}
                    </p>
                </div>

                {/* Bagian Bawah: Badge Tech Stack & Tombol Demo */}
                <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
                    {/* Badge Tech Stack (Pivot Data) */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.tech_stacks?.map((tech) => (
                            <span key={tech.id} className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-slate-300">
                                {tech.name}
                            </span>
                        ))}
                    </div>

                    {/* Tombol Demo Link */}
                    {project.project_url && (
                        <a 
                            href={project.project_url} 
                            target="_blank" 
                            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1 shadow transition-all"
                        >
                            <span>🌐</span> Demo
                        </a>
                    )}
                </div>
            </div>

        </div>
    );
}