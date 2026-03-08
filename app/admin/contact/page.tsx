'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Profile = {
    id: string;
    full_name: string;
    role: string;
    description: string;
    email: string;
    whatsapp: string;
    location: string;
    hero_badge: string;
    hero_heading_line1: string;
    hero_heading_line2: string;
    social_links: { platform: string; url: string; enabled: boolean }[];
};

export default function AdminContactPage() {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        fetchProfile();
    }, []);

    async function fetchProfile() {
        setLoading(true);
        const { data, error } = await supabase
            .from('profile')
            .select('*')
            .single();

        if (error) {
            console.error('Error fetching profile:', error);
        } else {
            setProfile(data);
        }
        setLoading(false);
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!profile) return;

        setSaving(true);
        const { error } = await supabase
            .from('profile')
            .upsert(profile);

        if (error) {
            alert('Gagal menyimpan profil: ' + error.message);
        } else {
            alert('Profil berhasil diperbarui!');
        }
        setSaving(false);
    }

    const updateSocialLink = (index: number, field: string, value: any) => {
        if (!profile) return;
        const newLinks = [...profile.social_links];
        newLinks[index] = { ...newLinks[index], [field]: value };
        setProfile({ ...profile, social_links: newLinks });
    };

    if (!isMounted) return null;

    return (
        <div className="admin-page">
            <header className="mb-10">
                <h1 className="text-2xl font-extrabold tracking-tight mb-2">Contact & Sosmed</h1>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Kelola informasi profil, landing page hero, dan link sosial media</p>
            </header>

            {loading ? (
                <div className="flex justify-center py-32">
                    <div className="animate-spin rounded-none h-6 w-6 border-2 border-[var(--accent)] border-t-transparent"></div>
                </div>
            ) : profile ? (
                <form onSubmit={handleSave} className="space-y-10 pb-32">
                    {/* Section: Hero & Branding */}
                    <section className="admin-card p-0">
                        <header className="admin-card-header bg-[#161616]">
                            <h2 className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-bold">Hero & Branding</h2>
                        </header>
                        <div className="admin-card-body space-y-6">
                            <div className="admin-form-row">
                                <label>Hero Badge (Status / Label)</label>
                                <input
                                    className="outline-none focus:border-[var(--accent)]"
                                    placeholder="Available for project..."
                                    value={profile.hero_badge || ''}
                                    onChange={e => setProfile({ ...profile, hero_badge: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="admin-form-row">
                                    <label>Heading Line 1</label>
                                    <input
                                        className="outline-none focus:border-[var(--accent)]"
                                        value={profile.hero_heading_line1 || ''}
                                        onChange={e => setProfile({ ...profile, hero_heading_line1: e.target.value })}
                                    />
                                </div>
                                <div className="admin-form-row">
                                    <label>Heading Line 2 (Hollow Style)</label>
                                    <input
                                        className="outline-none focus:border-[var(--accent)]"
                                        value={profile.hero_heading_line2 || ''}
                                        onChange={e => setProfile({ ...profile, hero_heading_line2: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="admin-form-row">
                                <label>Hero Description</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-[#080808] border border-[#2a2a2a] p-3 text-sm text-[#f0ede8] outline-none focus:border-[var(--accent)]"
                                    value={profile.description || ''}
                                    onChange={e => setProfile({ ...profile, description: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section: Contact Info */}
                    <section className="admin-card p-0">
                        <header className="admin-card-header bg-[#161616]">
                            <h2 className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-bold">Informasi Kontak</h2>
                        </header>
                        <div className="admin-card-body grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="admin-form-row">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="outline-none focus:border-[var(--accent)] font-mono"
                                    value={profile.email || ''}
                                    onChange={e => setProfile({ ...profile, email: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-row">
                                <label>WhatsApp Number</label>
                                <input
                                    className="outline-none focus:border-[var(--accent)] font-mono"
                                    placeholder="+62 8..."
                                    value={profile.whatsapp || ''}
                                    onChange={e => setProfile({ ...profile, whatsapp: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-row md:col-span-2">
                                <label>Lokasi Saat Ini</label>
                                <input
                                    className="outline-none focus:border-[var(--accent)]"
                                    value={profile.location || ''}
                                    onChange={e => setProfile({ ...profile, location: e.target.value })}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section: Social Links */}
                    <section className="admin-card p-0">
                        <header className="admin-card-header bg-[#161616]">
                            <h2 className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-bold">Social Media Links</h2>
                        </header>
                        <div className="admin-card-body p-0 divide-y divide-[#1f1f1f]">
                            {profile.social_links?.map((link, idx) => (
                                <div key={link.platform} className="admin-social-row px-6 py-4">
                                    <span className="font-bold text-[10px] tracking-widest">{link.platform}</span>
                                    <input
                                        placeholder="https://..."
                                        className="outline-none focus:border-[var(--accent)] text-xs h-9"
                                        value={link.url || ''}
                                        onChange={e => updateSocialLink(idx, 'url', e.target.value)}
                                    />
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => updateSocialLink(idx, 'enabled', !link.enabled)}
                                            className={`toggle ${link.enabled ? 'on' : ''}`}
                                        />
                                        <label className="text-[9px] uppercase tracking-tighter text-gray-600">Active</label>
                                    </div>
                                </div>
                            ))}

                            {(!profile.social_links || profile.social_links.length === 0) && (
                                <div className="p-8 text-center text-gray-700 italic text-xs">
                                    Sosial media belum diinisialisasi
                                </div>
                            )}
                        </div>
                    </section>

                    <footer className="fixed bottom-0 left-60 right-0 p-5 bg-[#101010]/95 backdrop-blur-md border-t border-[#1f1f1f] z-20">
                        <div className="max-w-4xl mx-auto flex justify-between items-center">
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                Autosave features ready
                            </div>
                            <button
                                disabled={saving}
                                className="admin-btn admin-btn-accent px-12 py-3 rounded-none font-extrabold text-xs tracking-widest shadow-2xl shadow-[var(--accent)]/10"
                            >
                                {saving ? 'UPDATING...' : 'PUBLISH CHANGES'}
                            </button>
                        </div>
                    </footer>
                </form>
            ) : (
                <div className="text-center py-20">
                    <p className="text-red-400">Gagal memuat profil. Pastikan data profil ada di database.</p>
                </div>
            )}
        </div>
    );
}
