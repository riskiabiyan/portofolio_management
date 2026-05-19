import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImages, faCircleLeft, faCircleRight } from "@fortawesome/free-regular-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

export default function ProjectCardHorizontal({ project }) {
    const images = project.project_images ?? [];
    const [previewOpen, setPreviewOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openPreview = (e) => {
        e.preventDefault();
        setCurrentIndex(0);
        setPreviewOpen(true);
    };

    const prev = (e) => {
        e.stopPropagation();
        setCurrentIndex((i) => (i - 1 + images.length) % images.length);
    };

    const next = (e) => {
        e.stopPropagation();
        setCurrentIndex((i) => (i + 1) % images.length);
    };

    return (
        <>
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
                    <h3 className="text-base font-bold text-white leading-tight">{project.title}</h3>
                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                        {project.description}
                    </p>
                </div>

                {/* Bagian Bawah: Badge Tech Stack & Tombol Demo */}
                <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
                    {/* Badge Tech Stack (Pivot Data) */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.tech_stacks?.map((tech) => (
                            <span key={tech.id} className="text-xs bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-slate-300">
                                {tech.name}
                            </span>
                        ))}
                    </div>

                    {/* Tombol-tombol aksi */}
                    <div className="flex items-center gap-2">
                        {/* Tombol Images Preview */}
                        {images.length > 0 && (
                            <button
                                type="button"
                                onClick={openPreview}
                                className="bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faImages} /> Images
                            </button>
                        )}

                        {/* Tombol Demo Link */}
                        {project.project_url && (
                            <a 
                                href={project.project_url} 
                                target="_blank" 
                                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> Demo
                            </a>
                        )}
                    </div>
                </div>
            </div>

        </div>

        {/* Modal Preview Gambar */}
        {previewOpen && images.length > 0 && (
            <div
                className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setPreviewOpen(false)}
            >
                <div
                    className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:p-6"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                            <h3 className="text-white font-semibold text-base sm:text-lg">{project.title}</h3>
                            {images.length > 1 && (
                                <p className="text-slate-400 text-sm mt-1">
                                    {currentIndex + 1} / {images.length}
                                </p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => setPreviewOpen(false)}
                            className="text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg px-3 py-1 text-sm"
                        >
                            Close
                        </button>
                    </div>

                    {/* Gambar + Navigasi */}
                    <div className="relative flex items-center justify-center">
                        {images.length > 1 && (
                            <button
                                type="button"
                                onClick={prev}
                                className="absolute left-0 z-10 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full w-9 h-9 flex items-center justify-center border border-slate-600 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faCircleLeft} className="text-lg" />
                            </button>
                        )}

                        <img
                            src={images[currentIndex]?.image_url}
                            alt={`${project.title} image ${currentIndex + 1}`}
                            className="w-full max-h-[70vh] object-contain rounded-xl border border-slate-700 bg-slate-950"
                        />

                        {images.length > 1 && (
                            <button
                                type="button"
                                onClick={next}
                                className="absolute right-0 z-10 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full w-9 h-9 flex items-center justify-center border border-slate-600 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faCircleRight} className="text-lg" />
                            </button>
                        )}
                    </div>

                    {/* Dot Indicator */}
                    {images.length > 1 && (
                        <div className="flex justify-center gap-2 mt-4">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
                                    className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-blue-400 w-4' : 'bg-slate-600 hover:bg-slate-500'}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )}
        </>
    );
}