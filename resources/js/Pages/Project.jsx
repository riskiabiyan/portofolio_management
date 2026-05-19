import React, { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImages, faCircleLeft, faCircleRight } from "@fortawesome/free-regular-svg-icons";
import { faArrowUpRightFromSquare, faCodeBranch, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import MainLayout from "@/Layouts/MainLayout";

/* ─── Inline Image Preview Modal ─── */
function ImagePreviewModal({ project, onClose }) {
    const images = project.project_images ?? [];
    const [currentIndex, setCurrentIndex] = useState(0);

    const prev = (e) => { e.stopPropagation(); setCurrentIndex((i) => (i - 1 + images.length) % images.length); };
    const next = (e) => { e.stopPropagation(); setCurrentIndex((i) => (i + 1) % images.length); };

    return (
        <div
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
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
                            <p className="text-slate-400 text-sm mt-1">{currentIndex + 1} / {images.length}</p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg px-3 py-1 text-sm flex items-center gap-1.5"
                    >
                        <FontAwesomeIcon icon={faXmark} /> Close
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
                                className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-blue-400 w-4" : "bg-slate-600 hover:bg-slate-500 w-2"}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

/* ─── Project Card ─── */
function ProjectCard({ project, onPreview }) {
    const images = project.project_images ?? [];

    return (
        <div className="bg-slate-800/30 rounded-xl overflow-hidden border border-slate-800 flex flex-col sm:flex-row gap-0 transition-all duration-300 hover:border-blue-500/60 hover:bg-slate-800/50 hover:shadow-xl hover:shadow-blue-500/10">

            {/* Thumbnail */}
            <div className="w-full sm:w-48 h-44 sm:h-auto bg-slate-950 flex-shrink-0 overflow-hidden">
                {project.thumbnail_url ? (
                    <img
                        src={project.thumbnail_url}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700 text-3xl">
                        <FontAwesomeIcon icon={faImages} />
                    </div>
                )}
            </div>

            {/* Detail */}
            <div className="flex flex-col justify-between flex-grow p-5 gap-3">
                <div>
                    <h3 className="text-base font-bold text-white leading-tight">{project.title}</h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">{project.description}</p>
                </div>

                {/* Footer: tech stacks + actions */}
                <div className="flex flex-wrap items-end justify-between gap-3">
                    {/* Badge Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.tech_stacks?.map((tech) => (
                            <span
                                key={tech.id}
                                className="text-xs bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-full text-slate-300"
                            >
                                {tech.name}
                            </span>
                        ))}
                    </div>

                    {/* Tombol Aksi */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {images.length > 0 && (
                            <button
                                type="button"
                                onClick={() => onPreview(project)}
                                className="bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faImages} /> Images
                            </button>
                        )}
                        {project.repository_url && (
                            <a
                                href={project.repository_url}
                                target="_blank"
                                className="bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faCodeBranch} /> Repo
                            </a>
                        )}
                        {project.project_url && (
                            <a
                                href={project.project_url}
                                target="_blank"
                                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
                            >
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} /> Demo
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── Main Page ─── */
export default function Project({ projects, techStacks }) {
    const [activeFilter, setActiveFilter] = useState("all");
    const [search, setSearch]             = useState("");
    const [previewProject, setPreviewProject] = useState(null);

    const filtered = useMemo(() => {
        return projects.filter((p) => {
            const matchesTech =
                activeFilter === "all" ||
                p.tech_stacks?.some((t) => String(t.id) === String(activeFilter));

            const matchesSearch =
                search.trim() === "" ||
                p.title.toLowerCase().includes(search.toLowerCase()) ||
                (p.description ?? "").toLowerCase().includes(search.toLowerCase());

            return matchesTech && matchesSearch;
        });
    }, [projects, activeFilter, search]);

    return (
        <MainLayout>
            {/* ── Hero Header ── */}
            <div className="mb-10 space-y-1">
                <h1 className="text-3xl font-bold text-white">My Projects</h1>
            </div>

            {/* ── Search + Filter bar ── */}
            <div className="mb-8 space-y-4">

                {/* Search */}
                <div className="relative max-w-md">
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm pointer-events-none"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search projects…"
                        className="w-full bg-slate-800/60 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    )}
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveFilter("all")}
                        className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 ${
                            activeFilter === "all"
                                ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                                : "bg-slate-800/60 border-slate-700 text-slate-400 hover:border-blue-500/60 hover:text-slate-200"
                        }`}
                    >
                        All
                        <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${activeFilter === "all" ? "bg-blue-500/50" : "bg-slate-700"}`}>
                            {projects.length}
                        </span>
                    </button>

                    {techStacks.map((tech) => {
                        const count = projects.filter((p) =>
                            p.tech_stacks?.some((t) => t.id === tech.id)
                        ).length;
                        if (count === 0) return null;
                        const isActive = String(activeFilter) === String(tech.id);

                        return (
                            <button
                                key={tech.id}
                                type="button"
                                onClick={() => setActiveFilter(String(tech.id))}
                                className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 ${
                                    isActive
                                        ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                                        : "bg-slate-800/60 border-slate-700 text-slate-400 hover:border-blue-500/60 hover:text-slate-200"
                                }`}
                            >

                                {tech.name}
                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-blue-500/50" : "bg-slate-700"}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── Result count ── */}
            <p className="text-xs text-slate-500 mb-4">
                {filtered.length === 0
                    ? "No projects found."
                    : `Showing ${filtered.length} project${filtered.length > 1 ? "s" : ""}`}
            </p>

            {/* ── Project List ── */}
            {filtered.length > 0 ? (
                <div className="space-y-4">
                    {filtered.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onPreview={setPreviewProject}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center space-y-3">
                    <div className="text-5xl text-slate-700">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </div>
                    <p className="text-slate-400 text-sm">No projects match your search or filter.</p>
                    <button
                        type="button"
                        onClick={() => { setActiveFilter("all"); setSearch(""); }}
                        className="text-xs text-blue-400 hover:underline mt-1"
                    >
                        Clear filters
                    </button>
                </div>
            )}

            {/* ── Image Preview Modal ── */}
            {previewProject && (
                <ImagePreviewModal
                    project={previewProject}
                    onClose={() => setPreviewProject(null)}
                />
            )}
        </MainLayout>
    );
}
