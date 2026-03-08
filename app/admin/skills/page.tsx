'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Skill = {
    id: string;
    name: string;
    category: string;
    highlight: boolean;
    display_order: number;
};

export default function AdminSkillsPage() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [isMounted, setIsMounted] = useState(false);

    // Form states
    const [showModal, setShowModal] = useState(false);
    const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
    const [formLoading, setFormLoading] = useState(false);

    const categories = ['Frontend', 'Backend', 'Cloud & Deploy', 'Bahasa & Tools'];

    useEffect(() => {
        setIsMounted(true);
        fetchSkills();
    }, []);

    async function fetchSkills() {
        setLoading(true);
        const { data, error } = await supabase
            .from('skills')
            .select('*')
            .order('category', { ascending: true })
            .order('display_order', { ascending: true });

        if (error) {
            console.error('Error fetching skills:', error);
        } else {
            setSkills(data || []);
        }
        setLoading(false);
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!editingSkill?.name || !editingSkill?.category) return;

        setFormLoading(true);
        const { error } = await supabase
            .from('skills')
            .upsert({
                id: editingSkill.id,
                name: editingSkill.name,
                category: editingSkill.category,
                highlight: editingSkill.highlight || false,
                display_order: editingSkill.display_order || 0,
            });

        if (error) {
            alert('Gagal menyimpan skill: ' + error.message);
        } else {
            setShowModal(false);
            setEditingSkill(null);
            fetchSkills();
        }
        setFormLoading(false);
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin ingin menghapus skill ini?')) return;

        const { error } = await supabase.from('skills').delete().eq('id', id);
        if (error) {
            alert('Gagal menghapus skill');
        } else {
            fetchSkills();
        }
    }

    const openAddModal = () => {
        setEditingSkill({ name: '', category: categories[0], highlight: false, display_order: 0 });
        setShowModal(true);
    };

    const openEditModal = (skill: Skill) => {
        setEditingSkill(skill);
        setShowModal(true);
    };

    if (!isMounted) return null;

    return (
        <div className="admin-page">
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight mb-2">Skills Management</h1>
                    <p className="text-gray-500 text-xs uppercase tracking-widest">Kelola daftar skill dan teknologi yang tampil di website</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="admin-btn admin-btn-accent px-6 py-2.5 font-bold"
                >
                    + Tambah Skill Baru
                </button>
            </header>

            {loading ? (
                <div className="flex justify-center py-32">
                    <div className="animate-spin rounded-none h-6 w-6 border-2 border-[var(--accent)] border-t-transparent"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categories.map(cat => {
                        const catSkills = skills.filter(s => s.category === cat);

                        return (
                            <div key={cat} className="admin-card">
                                <header className="admin-card-header bg-[#161616]">
                                    <h2 className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] font-bold">{cat}</h2>
                                    <span className="text-[10px] text-gray-600 font-mono">{catSkills.length} SKILLS</span>
                                </header>
                                <div className="admin-card-body p-0">
                                    {catSkills.length === 0 ? (
                                        <div className="p-8 text-center text-gray-700 text-xs italic">Belum ada skill di kategori ini</div>
                                    ) : (
                                        <div className="divide-y divide-[#1f1f1f]">
                                            {catSkills.map(skill => (
                                                <div key={skill.id} className="admin-skill-item hover:bg-[#141414] transition-colors p-1">
                                                    <div className="admin-skill-body px-4">
                                                        <span className={`skill-pill ${skill.highlight ? 'hl' : ''}`}>{skill.name}</span>
                                                        {skill.highlight && <span className="skill-hl text-[9px] uppercase tracking-tighter">★ Featured</span>}
                                                    </div>
                                                    <div className="admin-row-actions pr-4">
                                                        <button
                                                            onClick={() => openEditModal(skill)}
                                                            className="admin-btn admin-btn-ghost admin-btn-sm"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(skill.id)}
                                                            className="admin-btn admin-btn-danger admin-btn-sm opacity-30 hover:opacity-100"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {skills.length === 0 && !loading && (
                <div className="text-center py-20 border border-dashed border-[#222] rounded mt-8">
                    <p className="text-gray-600 text-sm">Belum ada skill. Klik Tambah Skill untuk memulai.</p>
                </div>
            )}

            {/* Modal Form */}
            {showModal && (
                <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <div className="admin-card w-full max-w-md overflow-hidden">
                        <header className="admin-card-header bg-[#161616]">
                            <h2 className="text-xs uppercase tracking-widest font-bold">{editingSkill?.id ? 'Edit Skill' : 'Tambah Skill Baru'}</h2>
                            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white text-xl leading-none">&times;</button>
                        </header>
                        <form onSubmit={handleSave} className="admin-card-body space-y-6">
                            <div className="admin-form-row">
                                <label>Nama Skill</label>
                                <input
                                    required
                                    className="outline-none focus:border-[var(--accent)]"
                                    value={editingSkill?.name || ''}
                                    onChange={e => setEditingSkill({ ...editingSkill, name: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-row">
                                <label>Kategori</label>
                                <select
                                    className="w-full bg-[#080808] border border-[#2a2a2a] p-3 text-sm text-[#f0ede8] outline-none appearance-none focus:border-[var(--accent)]"
                                    value={editingSkill?.category || ''}
                                    onChange={e => setEditingSkill({ ...editingSkill, category: e.target.value })}
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="flex items-center gap-3 bg-[#0a0a0a] p-3 border border-[#1f1f1f]">
                                <input
                                    type="checkbox"
                                    id="highlight"
                                    className="w-4 h-4 accent-[var(--accent)]"
                                    checked={editingSkill?.highlight || false}
                                    onChange={e => setEditingSkill({ ...editingSkill, highlight: e.target.checked })}
                                />
                                <label htmlFor="highlight" className="text-xs uppercase tracking-widest text-gray-400 cursor-pointer">Highlight / Featured</label>
                            </div>
                            <div className="admin-form-actions">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="admin-btn admin-btn-ghost mr-3 font-bold"
                                >
                                    Batal
                                </button>
                                <button
                                    disabled={formLoading}
                                    className="admin-btn admin-btn-accent px-8 font-bold disabled:opacity-50"
                                >
                                    {formLoading ? 'Menyimpan...' : 'Simpan Skill'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
