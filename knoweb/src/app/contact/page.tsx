'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { LEAD_FAILURE_MESSAGE, submitLeadToStrapi } from '@/lib/strapi';
import { CrowdCanvas } from '@/components/ui/skiper39';
import {
    TechEmailIcon,
    TechPhoneIcon,
    TechWhatsappIcon,
    TechLocationIcon,
} from '@/components/ui/TechGlowIcons';

interface LeafletMapInstance {
    remove: () => void;
    invalidateSize?: () => void;
}

interface LeafletControl {
    addTo: (map: LeafletMapInstance) => void;
}

interface LeafletLayer {
    addTo: (map: LeafletMapInstance) => LeafletLayer;
}

interface LeafletMarker extends LeafletLayer {
    bindPopup: (content: string) => { openPopup: () => void };
}

interface LeafletGlobal {
    map: (element: HTMLElement, options?: Record<string, unknown>) => LeafletMapInstance;
    control: {
        zoom: (options?: Record<string, unknown>) => LeafletControl;
    };
    tileLayer: (url: string, options?: Record<string, unknown>) => LeafletLayer;
    divIcon: (options?: Record<string, unknown>) => unknown;
    marker: (coords: [number, number], options?: Record<string, unknown>) => LeafletMarker;
}

declare global {
    interface Window {
        L?: LeafletGlobal;
    }
}

const inquiryTypes = [
    'SaaS Platform Enquiry',
    'Custom Software Project',
    'Request a Demo',
    'Pricing & Subscription',
    'Technical Support',
    'Partnership',
    'Other',
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        role: '',
        inquiry: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let mapInstance: LeafletMapInstance | null = null;

        // 1. Ensure Leaflet CSS is loaded in document head
        if (!document.getElementById('leaflet-css')) {
            const link = document.createElement('link');
            link.id = 'leaflet-css';
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            document.head.appendChild(link);
        }

        const initMap = (L: LeafletGlobal) => {
            if (!mapContainerRef.current || mapInstance) return;

            // Coordinates for No. 11/1/2, Udugama Road, Makuluwa, Galle, Sri Lanka
            const pinCoords: [number, number] = [6.0428, 80.2186];
            const centerCoords: [number, number] = pinCoords;

            const map = L.map(mapContainerRef.current, {
                center: centerCoords,
                zoom: 16,
                scrollWheelZoom: false,
                zoomControl: false,
            });

            // Position zoom controls in the top-right corner
            L.control.zoom({ position: 'topright' }).addTo(map);

            // OpenStreetMap Standard Tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
                maxZoom: 19,
                subdomains: ['a', 'b', 'c'],
            }).addTo(map);

            // Sleek Custom Marker Pin
            const pinIcon = L.divIcon({
                className: 'custom-map-pin',
                html: `
                    <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                        <div style="position: absolute; bottom: 3px; width: 14px; height: 14px; border-radius: 50%; background: rgba(0, 102, 255, 0.4); animation: mapBeaconPulse 2s cubic-bezier(0, 0.2, 0.8, 1) infinite;"></div>
                        <svg width="34" height="42" viewBox="0 0 24 30" fill="none" style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3)); transform: translateY(-2px);">
                            <path d="M12 0C5.37 0 0 5.37 0 12C0 20.25 10.5 28.88 11.25 29.5C11.47 29.68 11.73 29.78 12 29.78C12.27 29.78 12.53 29.68 12.75 29.5C13.5 28.88 24 20.25 24 12C24 5.37 18.63 0 12 0Z" fill="#0066FF"/>
                            <circle cx="12" cy="11" r="4.5" fill="#FFFFFF"/>
                            <circle cx="12" cy="11" r="2.2" fill="#004FEB"/>
                        </svg>
                    </div>
                `,
                iconSize: [34, 42],
                iconAnchor: [17, 40],
                popupAnchor: [0, -38],
            });

            const marker = L.marker(pinCoords, { icon: pinIcon });
            marker.addTo(map);
            marker.bindPopup(`
                <div style="font-family: Inter, sans-serif; padding: 4px 6px; min-width: 190px;">
                    <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                        <span style="width: 7px; height: 7px; border-radius: 50%; background: #0066FF;"></span>
                        <span style="font-weight: 700; color: #0A192F; font-size: 13px;">Knoweb (Pvt) Ltd</span>
                    </div>
                    <div style="color: #475569; font-size: 11.5px; line-height: 1.45;">
                        No. 11/1/2, Udugama Road,<br/>Makuluwa, Galle, Sri Lanka
                    </div>
                    <a href="https://maps.google.com/?q=6.0428,80.2186" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 6px; font-size: 11px; font-weight: 600; color: #0066FF; text-decoration: none;">
                        Open in Google Maps &rarr;
                    </a>
                </div>
            `).openPopup();

            mapInstance = map;

            setTimeout(() => {
                if (map && map.invalidateSize) {
                    map.invalidateSize();
                }
            }, 300);
        };

        // 2. Ensure Leaflet JS is loaded
        if (typeof window !== 'undefined' && window.L) {
            initMap(window.L);
        } else {
            const existingScript = document.getElementById('leaflet-js');
            if (!existingScript) {
                const script = document.createElement('script');
                script.id = 'leaflet-js';
                script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                script.async = true;
                script.onload = () => {
                    if (window.L) {
                        initMap(window.L);
                    }
                };
                document.body.appendChild(script);
            } else {
                existingScript.addEventListener('load', () => {
                    if (window.L) {
                        initMap(window.L);
                    }
                });
            }
        }

        return () => {
            if (mapInstance) {
                mapInstance.remove();
            }
        };
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const result = await submitLeadToStrapi({
                name: formData.name,
                email: formData.email,
                company: formData.company || undefined,
                role: formData.role || undefined,
                inquiry: formData.inquiry,
                message: formData.message,
            });

            if (!result.success) {
                setErrorMessage(LEAD_FAILURE_MESSAGE);
                return;
            }

            setSubmitted(true);
        } catch (err: unknown) {
            console.error('Lead submission failed:', err);
            const message = err instanceof Error ? err.message : 'Failed to submit form. Please try again.';
            setErrorMessage(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* ── Edge-to-edge Hero Section matching Home Page Design & Typography ── */}
            <section
                style={{
                    position: 'relative',
                    minHeight: 'calc(100vh - 68px)',
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#050811',
                    overflow: 'hidden',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                }}
            >
                {/* ── Right-Side Feature Visual: Dynamic Animated Crowd (Option 2) ── */}
                <div
                    className="contact-crowd-stage"
                    style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        bottom: 0,
                        width: '58%',
                        zIndex: 2,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'flex-end',
                        pointerEvents: 'none',
                        maskImage:
                            'linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.4) 10%, rgba(0, 0, 1) 25%)',
                        WebkitMaskImage:
                            'linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.4) 10%, rgba(0, 0, 1) 25%)',
                    }}
                >
                    <CrowdCanvas
                        src="https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png"
                        rows={15}
                        cols={7}
                        className="w-full h-full"
                        style={{
                            width: '100%',
                            height: '100%',
                            filter: 'invert(1) opacity(0.92) drop-shadow(0 2px 14px rgba(0, 229, 255, 0.35))',
                        }}
                    />
                </div>

                {/* Ambient Pulsating Glow 1 (Violet / Purple) */}
                <div
                    style={{
                        position: 'absolute',
                        top: '18%',
                        right: '8%',
                        width: '680px',
                        height: '680px',
                        borderRadius: '50%',
                        background:
                            'radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.09) 38%, transparent 72%)',
                        pointerEvents: 'none',
                        filter: 'blur(50px)',
                        animation: 'heroAuraPulse 7s ease-in-out infinite',
                        zIndex: 1,
                    }}
                />

                {/* Ambient Pulsating Glow 2 (Electric Cyan / Royal Blue) */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: '12%',
                        right: '24%',
                        width: '460px',
                        height: '460px',
                        borderRadius: '50%',
                        background:
                            'radial-gradient(circle, rgba(0, 229, 255, 0.14) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(45px)',
                        animation: 'heroAuraPulseSecondary 9s ease-in-out infinite alternate',
                        zIndex: 1,
                    }}
                />

                {/* Left-to-Right Dark Gradient Vignette for Guaranteed WCAG Contrast */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'linear-gradient(90deg, #050811 0%, #050811 38%, rgba(5, 8, 17, 0.88) 56%, rgba(5, 8, 17, 0.28) 82%, transparent 100%)',
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />

                {/* Mobile Top-to-Bottom Vignette Overlay */}
                <div
                    className="block md:hidden"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'linear-gradient(180deg, #050811 0%, #050811 40%, rgba(5, 8, 17, 0.70) 70%, rgba(5, 8, 17, 0.15) 100%)',
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />

                {/* Edge-to-edge Content Container */}
                <div
                    className="container-max"
                    style={{
                        position: 'relative',
                        zIndex: 3,
                        paddingTop: '64px',
                        paddingBottom: '72px',
                        width: '100%',
                    }}
                >
                    <div style={{ maxWidth: '680px' }}>
                        {/* Top Breadcrumb */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.85rem',
                                marginBottom: '24px',
                            }}
                        >
                            <Link
                                href="/"
                                style={{
                                    color: '#00E5FF',
                                    textDecoration: 'none',
                                    fontWeight: 500,
                                    transition: 'color 0.2s ease',
                                }}
                            >
                                Home
                            </Link>
                            <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>/</span>
                            <span style={{ color: '#E2E8F0', fontWeight: 500 }}>Contact</span>
                        </div>

                        {/* Main Headline (H1) */}
                        <h1
                            style={{
                                fontFamily:
                                    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                                fontSize: 'clamp(2.75rem, 5.8vw, 5.25rem)',
                                fontWeight: 300,
                                lineHeight: 1.12,
                                color: '#FFFFFF',
                                letterSpacing: '-0.025em',
                                marginBottom: '24px',
                            }}
                        >
                            Start a Conversation
                        </h1>

                        {/* Description Paragraph */}
                        <p
                            style={{
                                fontFamily:
                                    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                                fontSize: 'clamp(1.05rem, 1.35vw, 1.2rem)',
                                fontWeight: 400,
                                lineHeight: 1.65,
                                color: '#94A3B8',
                                maxWidth: '620px',
                                margin: 0,
                            }}
                        >
                            Whether you need a platform demo, a custom software discussion, or
                            simply want to explore your options — we are ready to talk.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Contact Form & Direct Channels (Modern Luxury Redesign) ── */}
            <section className="contact-section-wrap">
                {/* Ambient Decorative Glow Elements in Background */}
                <div
                    style={{
                        position: 'absolute',
                        top: '10%',
                        left: '-5%',
                        width: '500px',
                        height: '500px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(70px)',
                        zIndex: 0,
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: '5%',
                        right: '-5%',
                        width: '600px',
                        height: '600px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        filter: 'blur(80px)',
                        zIndex: 0,
                    }}
                />

                <div className="container-max" style={{ position: 'relative', zIndex: 1 }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                            gap: '48px',
                            alignItems: 'start',
                        }}
                    >
                        {/* ── Left column: Direct Channels + Interactive Map ── */}
                        <div>
                            <div style={{ marginBottom: '32px' }}>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '6px 14px',
                                        borderRadius: '999px',
                                        background: 'rgba(0, 174, 239, 0.10)',
                                        border: '1px solid rgba(0, 174, 239, 0.25)',
                                        color: '#00AEEF',
                                        fontSize: '0.82rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.04em',
                                        textTransform: 'uppercase',
                                        marginBottom: '16px',
                                    }}
                                >
                                    <span
                                        style={{
                                            width: '6px',
                                            height: '6px',
                                            borderRadius: '50%',
                                            background: '#00E5FF',
                                            boxShadow: '0 0 8px #00E5FF',
                                        }}
                                    />
                                    Direct Channels
                                </div>

                                <h2
                                    className="kw-heading"
                                    style={{
                                        fontSize: 'clamp(1.75rem, 2.5vw, 2.3rem)',
                                        fontWeight: 800,
                                        letterSpacing: '-0.025em',
                                        lineHeight: 1.2,
                                        marginBottom: '12px',
                                    }}
                                >
                                    We respond within one business day.
                                </h2>
                                <p
                                    className="kw-subheading"
                                    style={{
                                        fontSize: '0.98rem',
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Choose the channel that suits your preference. For urgent production matters or rapid estimates, WhatsApp provides the fastest response.
                                </p>
                            </div>

                            {/* Contact Method Sleek Minimalist Rows */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '32px' }}>
                                {/* Email Address */}
                                <a
                                    href="mailto:info@knowebsolutions.com"
                                    className="contact-minimal-row"
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                        <TechEmailIcon size={34} color="#0055FF" idPrefix="contact-email" />
                                        <div>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                                Email Address
                                            </div>
                                            <div className="kw-heading" style={{ fontSize: '1rem', fontWeight: 700, marginTop: '2px' }}>
                                                info@knowebsolutions.com
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-row-arrow" style={{ color: '#0055FF', display: 'flex', alignItems: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </a>

                                {/* Direct Phone */}
                                <a
                                    href="tel:+94711102102"
                                    className="contact-minimal-row"
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                        <TechPhoneIcon size={34} color="#0055FF" idPrefix="contact-phone" />
                                        <div>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                                Direct Phone
                                            </div>
                                            <div className="kw-heading" style={{ fontSize: '1rem', fontWeight: 700, marginTop: '2px' }}>
                                                +94 71 110 2102
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-row-arrow" style={{ color: '#0055FF', display: 'flex', alignItems: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </a>

                                {/* Instant WhatsApp */}
                                <a
                                    href="https://wa.me/94711102102"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-minimal-row"
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                        <TechWhatsappIcon size={34} color="#0055FF" idPrefix="contact-wa" />
                                        <div>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                                Instant WhatsApp
                                            </div>
                                            <div className="kw-heading" style={{ fontSize: '1rem', fontWeight: 700, marginTop: '2px' }}>
                                                +94 71 110 2102
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-row-arrow" style={{ color: '#0055FF', display: 'flex', alignItems: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </a>

                                {/* Headquarters Location */}
                                <a
                                    href="https://maps.google.com/?q=6.0428,80.2186"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-minimal-row"
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                        <TechLocationIcon size={34} color="#0055FF" idPrefix="contact-loc" />
                                        <div>
                                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                                Headquarters Location
                                            </div>
                                            <div className="kw-heading" style={{ fontSize: '0.96rem', fontWeight: 700, marginTop: '2px' }}>
                                                No. 11/1/2, Udugama Road, Makuluwa, Galle
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-row-arrow" style={{ color: '#0055FF', display: 'flex', alignItems: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </a>
                            </div>

                            {/* ── Interactive Map Card ── */}
                            <div className="contact-map-card">
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: '16px',
                                    }}
                                >
                                    <div>
                                        <h3 className="kw-heading" style={{ fontSize: '1rem', fontWeight: 800, margin: 0 }}>
                                            Visit Our Office
                                        </h3>
                                        <p className="kw-subheading" style={{ fontSize: '0.82rem', margin: '3px 0 0' }}>
                                            Galle, Southern Province, Sri Lanka
                                        </p>
                                    </div>

                                    <a
                                        href="https://maps.google.com/?q=6.0428,80.2186"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            padding: '8px 16px',
                                            borderRadius: '999px',
                                            background: 'linear-gradient(135deg, rgba(0, 174, 239, 0.15) 0%, rgba(37, 99, 235, 0.15) 100%)',
                                            border: '1px solid rgba(0, 174, 239, 0.35)',
                                            color: '#00AEEF',
                                            fontWeight: 700,
                                            fontSize: '0.82rem',
                                            textDecoration: 'none',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        <span>Directions</span>
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="7" y1="17" x2="17" y2="7"></line>
                                            <polyline points="7 7 17 7 17 17"></polyline>
                                        </svg>
                                    </a>
                                </div>

                                <div
                                    ref={mapContainerRef}
                                    style={{
                                        width: '100%',
                                        height: '240px',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        border: '1px solid var(--border)',
                                        position: 'relative',
                                        zIndex: 1,
                                    }}
                                />
                            </div>
                        </div>

                        {/* ── Right column: Luxury Enquiry Form ── */}
                        <div className="contact-form-card">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <h2 className="kw-heading" style={{ fontSize: '1.45rem', fontWeight: 800, margin: 0 }}>
                                    Send us an enquiry
                                </h2>
                                <span
                                    style={{
                                        fontSize: '0.78rem',
                                        fontWeight: 700,
                                        color: '#10B981',
                                        background: 'rgba(16, 185, 129, 0.1)',
                                        border: '1px solid rgba(16, 185, 129, 0.25)',
                                        padding: '4px 10px',
                                        borderRadius: '999px',
                                    }}
                                >
                                    ● Avg. Reply: &lt; 2h
                                </span>
                            </div>

                            <p className="kw-subheading" style={{ fontSize: '0.92rem', marginBottom: '32px', lineHeight: 1.6 }}>
                                Fill out the form below. A solutions specialist will review your requirements and follow up shortly.
                            </p>

                            {submitted ? (
                                <div
                                    style={{
                                        padding: '48px 24px',
                                        background: 'rgba(16, 185, 129, 0.08)',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(16, 185, 129, 0.25)',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '56px',
                                            height: '56px',
                                            borderRadius: '50%',
                                            background: 'rgba(16, 185, 129, 0.18)',
                                            border: '1px solid rgba(16, 185, 129, 0.4)',
                                            color: '#10B981',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 20px',
                                        }}
                                    >
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h3 className="kw-heading" style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>
                                        Enquiry Received
                                    </h3>
                                    <p className="kw-subheading" style={{ fontSize: '0.92rem', lineHeight: 1.6, maxWidth: '400px', margin: '0 auto' }}>
                                        Thank you for reaching out. A Knoweb solutions architect will review your project requirements and respond within one business day.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div>
                                            <label htmlFor="name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                                Full Name <span style={{ color: '#00E5FF' }}>*</span>
                                            </label>
                                            <input
                                                id="name"
                                                type="text"
                                                placeholder="e.g. Priyantha Silva"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="contact-field-input"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                                Work Email <span style={{ color: '#00E5FF' }}>*</span>
                                            </label>
                                            <input
                                                id="email"
                                                type="email"
                                                placeholder="priyantha@company.com"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="contact-field-input"
                                            />
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div>
                                            <label htmlFor="company" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                                Company / Organization
                                            </label>
                                            <input
                                                id="company"
                                                type="text"
                                                placeholder="e.g. Apex Holdings"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                className="contact-field-input"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="role" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                                Your Role
                                            </label>
                                            <input
                                                id="role"
                                                type="text"
                                                placeholder="e.g. Managing Director"
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                                className="contact-field-input"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="inquiry" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                            Nature of Enquiry <span style={{ color: '#00E5FF' }}>*</span>
                                        </label>
                                        <select
                                            id="inquiry"
                                            required
                                            value={formData.inquiry}
                                            onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                                            className="contact-field-input"
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <option value="">Select enquiry type</option>
                                            {inquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                            Message <span style={{ color: '#00E5FF' }}>*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            placeholder="Tell us about your business and what you're looking for..."
                                            rows={5}
                                            required
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="contact-field-input"
                                            style={{ resize: 'vertical' }}
                                        />
                                    </div>

                                    {errorMessage && (
                                        <div
                                            style={{
                                                padding: '12px 16px',
                                                background: '#FEF2F2',
                                                border: '1px solid #FCA5A5',
                                                borderRadius: '8px',
                                                color: '#991B1B',
                                                fontSize: '0.875rem',
                                                lineHeight: 1.4,
                                            }}
                                        >
                                            {errorMessage}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        style={{
                                            alignSelf: 'flex-start',
                                            padding: '14px 34px',
                                            fontSize: '0.98rem',
                                            fontWeight: 700,
                                            background: 'linear-gradient(135deg, #0052FF 0%, #0066FF 50%, #00AEEF 100%)',
                                            color: '#FFFFFF',
                                            border: 'none',
                                            borderRadius: '10px',
                                            opacity: isSubmitting ? 0.7 : 1,
                                            cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            boxShadow: '0 8px 24px -4px rgba(0, 82, 255, 0.45)',
                                            transition: 'all 0.25s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 12px 30px -4px rgba(0, 82, 255, 0.6), 0 0 18px rgba(0, 174, 239, 0.35)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isSubmitting) {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(0, 82, 255, 0.45)';
                                            }
                                        }}
                                    >
                                        {isSubmitting ? 'Sending Message...' : 'Send Message'}
                                        {!isSubmitting && (
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
