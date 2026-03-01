"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { client } from "@/sanity/lib/client";

interface Certification {
    _id: string;
    title: string;
    organization: string;
    date: string;
    credentialUrl?: string;
    badgeColor?: string;
    order?: number;
}

const CERTIFICATIONS_QUERY = `*[_type == "certification"] | order(order asc, date desc) {
  _id,
  title,
  organization,
  date,
  credentialUrl,
  badgeColor,
  order
}`;

// Icon for the certificate badge
function CertIcon({ color }: { color: string }) {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle cx="20" cy="20" r="19" stroke={color} strokeWidth="2" />
            <path
                d="M20 10L22.9 16.9L30.5 17.6L24.9 22.7L26.6 30.1L20 26.3L13.4 30.1L15.1 22.7L9.5 17.6L17.1 16.9L20 10Z"
                fill={color}
                opacity="0.85"
            />
        </svg>
    );
}

function formatDate(dateStr: string) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

export default function Certifications() {
    const [certs, setCerts] = useState<Certification[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        client
            .fetch<Certification[]>(CERTIFICATIONS_QUERY)
            .then((data) => {
                setCerts(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <section className="relative py-20 px-4 sm:px-6 md:px-10 bg-black overflow-hidden">
            {/* Background glow blobs */}
            <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 rounded-full bg-purple-700/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl" />

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-14"
            >
                <p className="text-sm uppercase tracking-[0.3em] text-purple-400 mb-3 font-medium">
                    Achievements
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                    My{" "}
                    <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        Certifications
                    </span>
                </h2>
                <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
            </motion.div>

            {/* Cards */}
            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                </div>
            ) : certs.length === 0 ? (
                <p className="text-center text-zinc-500 text-sm py-10">
                    No certifications added yet. Add them via the Sanity Studio at{" "}
                    <span className="text-purple-400">/studio</span>
                </p>
            ) : (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
                >
                    {certs.map((cert) => {
                        const color = cert.badgeColor || "#7c3aed";
                        return (
                            <motion.div
                                key={cert._id}
                                variants={cardVariants}
                                whileHover={{
                                    scale: 1.03,
                                    boxShadow: `0 0 30px ${color}40`,
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                className="relative group rounded-2xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-sm p-6 flex flex-col gap-4 overflow-hidden cursor-default"
                                style={{
                                    boxShadow: `0 0 0px ${color}00`,
                                }}
                            >
                                {/* Top glow line */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl transition-opacity duration-300 opacity-60 group-hover:opacity-100"
                                    style={{
                                        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                                    }}
                                />

                                {/* Badge icon + org */}
                                <div className="flex items-center gap-3">
                                    <CertIcon color={color} />
                                    <span
                                        className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border"
                                        style={{
                                            color,
                                            borderColor: `${color}55`,
                                            background: `${color}15`,
                                        }}
                                    >
                                        {cert.organization}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="text-white font-bold text-lg leading-snug">
                                    {cert.title}
                                </h3>

                                {/* Date */}
                                <p className="text-zinc-400 text-sm">
                                    🗓 {formatDate(cert.date)}
                                </p>

                                {/* Credential Link */}
                                {cert.credentialUrl && (
                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm font-medium mt-auto transition-colors"
                                        style={{ color }}
                                    >
                                        View Certificate
                                        <motion.span
                                            initial={{ x: 0 }}
                                            whileHover={{ x: 4 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                            className="inline-block"
                                        >
                                            ↗
                                        </motion.span>
                                    </a>
                                )}

                                {/* Bottom shimmer on hover */}
                                <div
                                    className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                                    style={{
                                        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                                    }}
                                />
                            </motion.div>
                        );
                    })}
                </motion.div>
            )}
        </section>
    );
}
