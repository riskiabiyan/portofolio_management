import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import MainLayout from "@/Layouts/MainLayout";
import ProjectCardHorizontal from "@/Components/ProjectCardHorizontal"; 

export default function Home({ user, services, educations, experiences, projects, certificates }) {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const formatMonthYear = (dateString) => {
        if (!dateString) {
            return null;
        }

        const [year, month] = dateString.split("-").map(Number);

        if (!year || !month) {
            return null;
        }

        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        }).format(new Date(Date.UTC(year, month - 1, 1)));
    };

    const formatEducationPeriod = (education) => {
        const start = formatMonthYear(education?.start_date);

        if (!start) {
            return null;
        }

        const end = education?.is_current ? "Now" : formatMonthYear(education?.end_date);

        return end ? `${start} - ${end}` : start;
    };

    const formatExperiencePeriod = (experience) => {
        const start = formatMonthYear(experience?.start_date);

        if (!start) {
            return null;
        }

        const end = experience?.is_current ? "Now" : formatMonthYear(experience?.end_date);

        return end ? `${start} - ${end}` : start;
    };

    const socialLinks = [
        {
            href: user?.link_whatsapp,
            label: "WhatsApp",
            icon: faWhatsapp,
            className: "border-emerald-500/60 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300",
        },
        {
            href: user?.link_github,
            label: "GitHub",
            icon: faGithub,
            className: "border-slate-500/60 text-slate-200 hover:border-slate-300 hover:bg-slate-100/10 hover:text-white",
        },
        {
            href: user?.link_linkedin,
            label: "LinkedIn",
            icon: faLinkedinIn,
            className: "border-blue-500/60 text-blue-400 hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-300",
        },
    ].filter((link) => link.href);

    return (
        <MainLayout>
            {/* KONTEN UTAMA: Pembagian 2 Kolom Menggunakan Grid Tailwind */}
            {/* Pada mobile (cols-1), pada komputer/lg (cols-12: kiri ambil 5 kotak, kanan ambil 7 kotak) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* ======================================================== */}
                {/* ⬅️ KOLOM KIRI (Profil, Services, Education, Experience) (lg:col-span-5) */}
                {/* ======================================================== */}
                <div className="lg:col-span-5 space-y-8">
                    
                    {/* CARD 1: PROFILE */}
                    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 flex gap-5 items-center transition-all duration-300 hover:border-blue-500/70 hover:bg-slate-800/70 hover:shadow-lg hover:shadow-blue-500/10">
                        <img 
                            src={user?.picture_url} 
                            alt={user?.name} 
                            className="w-24 h-24 rounded-full object-cover border-2 border-blue-500 shadow-md"
                        />
                        <div className="space-y-2">
                            <h2 className="text-2xl font-bold text-white">{user?.name || "Riski Abiyantoro"}</h2>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                {user?.description || "Manning Agency Staff, Programmer, and Operational."}
                            </p>
                            {/* SOSIAL MEDIA ICONS */}
                            <div className="flex gap-3 pt-1">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={link.label}
                                        title={link.label}
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-slate-900/70 transition-all duration-300 ${link.className}`}
                                    >
                                        <FontAwesomeIcon icon={link.icon} className="text-base" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CARD 2: MY SERVICES */}
                    <div className="space-y-4">
                        <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-base font-bold text-slate-300">
                            My Services
                        </div>
                        <div className="space-y-3">
                            {services?.map((service, index) => (
                                <div key={service.id} className="bg-slate-800/40 p-5 rounded-xl border border-slate-800/60 transition-all duration-300 hover:border-blue-500 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-blue-500/10">
                                    <h4 className="font-semibold text-white text-sm">{index + 1}. {service.title}</h4>
                                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CARD 3: EDUCATION BACKGROUND */}
                    <div className="space-y-4">
                        <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-base font-bold text-slate-300">
                            Education Background
                        </div>
                        <div className="space-y-3">
                            {educations?.map((edu) => (
                                <div key={edu.id} className="bg-slate-800/40 p-5 rounded-xl border border-slate-800/60 transition-all duration-300 hover:border-blue-500 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-blue-500/10">
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">{edu.name}</h4>
                                        <p className="text-xs text-slate-400 mt-1">{formatEducationPeriod(edu)}</p>
                                        <span className="text-[11px] text-slate-500 block">{edu.duration}</span>
                                        <p className="text-xs text-slate-400 pt-1 leading-relaxed">{edu.city}, {edu.country}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CARD 4: EXPERIENCE */}
                    <div className="space-y-4">
                        <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-base font-bold text-slate-300">
                            Experience
                        </div>
                        <div className="space-y-3">
                            {experiences?.map((exp) => (
                                <div key={exp.id} className="bg-slate-800/40 p-5 rounded-xl border border-slate-800/60 space-y-1 transition-all duration-300 hover:border-blue-500 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-blue-500/10">
                                    <h4 className="font-semibold text-white text-sm">{exp.position} at {exp.company_name}</h4>
                                    <span className="text-xs text-slate-400 block">{formatExperiencePeriod(exp)}</span>
                                    <span className="text-[11px] text-slate-500 block">{exp.duration}</span>
                                    <p className="text-xs text-slate-400 pt-1 leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* ======================================================== */}
                {/* ➡️ KOLOM KANAN (My Portfolios / Daftar Project Horizontal) (lg:col-span-7) */}
                {/* ======================================================== */}
                <div className="lg:col-span-7 space-y-4">
                    <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-base font-bold text-slate-300">
                        My Portfolios
                    </div>
                    
                    {/* List Project */}
                    <div className="space-y-4">
                        {projects?.map((project) => (
                            <ProjectCardHorizontal key={project.id} project={project} />
                        ))}
                    </div>

                    <div className="text-center pt-4">
                        <a href="/all-projects" className="text-sm text-blue-400 hover:underline">Explore my portfolio &rarr;</a>
                    </div>

                    <div className="space-y-4 pt-2">
                        <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-base font-bold text-slate-300">
                            Certificates
                        </div>

                        <div className="space-y-3">
                            {certificates?.length ? (
                                certificates.map((certificate) => (
                                    <button
                                        type="button"
                                        key={certificate.id}
                                        onClick={() => certificate.file_url && setSelectedCertificate(certificate)}
                                        className="w-full text-left bg-slate-800/40 p-4 rounded-xl border border-slate-800/60 flex items-start gap-4 transition-all duration-300 hover:border-blue-500 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer"
                                    >
                                        {certificate.file_url && (
                                            <img
                                                src={certificate.file_url}
                                                alt={certificate.title}
                                                className="w-20 h-14 rounded-md object-cover border border-slate-700 hover:border-blue-400 transition-colors"
                                            />
                                        )}

                                        <div className="min-w-0">
                                            <h4 className="font-semibold text-white text-sm">{certificate.title}</h4>
                                            <p className="text-xs text-slate-400 mt-1">{certificate.source}</p>
                                            <p className="text-[11px] text-slate-500 mt-1">{formatMonthYear(certificate.date_event)}</p>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-800/60 text-xs text-slate-400">
                                    No certificates available yet.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>

            {selectedCertificate?.file_url && (
                <div
                    className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setSelectedCertificate(null)}
                >
                    <div
                        className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:p-6"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <h3 className="text-white font-semibold text-base sm:text-lg">{selectedCertificate.title}</h3>
                                <p className="text-slate-400 text-sm mt-1">{selectedCertificate.source}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedCertificate(null)}
                                className="text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg px-3 py-1 text-sm"
                            >
                                Close
                            </button>
                        </div>

                        <img
                            src={selectedCertificate.file_url}
                            alt={selectedCertificate.title}
                            className="w-full max-h-[75vh] object-contain rounded-xl border border-slate-700 bg-slate-950"
                        />
                    </div>
                </div>
            )}
        </MainLayout>
    );
}