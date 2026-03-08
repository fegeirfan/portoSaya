'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Project = {
    id: string;
    title: string;
    description: string;
    stack: { name: string; highlight?: boolean }[];
    href: string;
};

export default function AdminPortfolioPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    // Form states
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        fetchProjects();
    }, []);

    async function fetchProjects() {
        setLoading(true);
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching projects:', error);
            setError('Gagal mengambil data portfolio. Pastikan tabel "projects" sudah ada di Supabase.');
        } else {
            setProjects(data || []);
            setError(null);
        }
        setLoading(false);
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!editingProject?.title) return;

        setFormLoading(true);
        const { error } = await supabase
            .from('projects')
            .upsert({
                id: editingProject.id,
                title: editingProject.title,
                description: editingProject.description,
                stack: editingProject.stack || [],
                href: editingProject.href || '#',
            });

        if (error) {
            alert('Gagal menyimpan project: ' + error.message);
        } else {
            setShowModal(false);
            setEditingProject(null);
            fetchProjects();
        }
        setFormLoading(false);
    }

    async function handleDelete(id: string) {
        if (!confirm('Yakin ingin menghapus project ini?')) return;

        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) {
            alert('Gagal menghapus project');
        } else {
            fetchProjects();
        }
    }

    const openAddModal = () => {
        setEditingProject({ title: '', description: '', stack: [], href: '' });
        setShowModal(true);
    };

    const openEditModal = (project: Project) => {
        setEditingProject(project);
        setShowModal(true);
    };

    if (!isMounted) return null;

    return (
        <div className="admin-page">
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight mb-2">Portfolio Management</h1>
                    <p className="text-gray-500 text-xs uppercase tracking-widest">Kelola daftar project yang ditampilkan di landing page</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="admin-btn admin-btn-accent px-6 py-2.5 rounded-none font-bold"
                >
                    + Tambah Project Baru
                </button>
            </header>

            {error && (
                <div className="bg-red-900/10 border border-red-500/30 text-red-300 p-4 mb-8 text-xs font-mono tracking-tight">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex justify-center py-32">
                    <div className="animate-spin rounded-none h-6 w-6 border-2 border-[var(--accent)] border-t-transparent"></div>
                </div>
            ) : (
                <div className="admin-card">
                    <div className="admin-project-table">
                        <div className="admin-project-row is-head">
                            <span>Idx</span>
                            <span>Project Details</span>
                            <span>Tech Stack</span>
                            <span>Aksi</span>
                        </div>

                        {projects.length === 0 ? (
                            <div className="text-center py-20 text-gray-600 italic text-sm">
                                Belum ada project. Klik Tambah Project untuk memulai.
                            </div>
                        ) : (
                            projects.map((project, idx) => (
                                <div key={project.id} className="admin-project-row">
                                    <span className="project-index">{(idx + 1).toString().padStart(2, '0')}</span>
                                    <div className="project-info">
                                        <strong>{project.title}</strong>
                                        <small className="line-clamp-1">{project.description}</small>
                                    </div>
                                    <div className="project-stack">
                                        {project.stack?.map((s) => (
                                            <em key={s.name}>{s.name}</em>
                                        ))}
                                    </div>
                                    <div className="admin-row-actions">
                                        <button
                                            onClick={() => openEditModal(project)}
                                            className="admin-btn admin-btn-ghost admin-btn-sm"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id)}
                                            className="admin-btn admin-btn-danger admin-btn-sm"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* Modal Form */}
            {showModal && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <div className="admin-card w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
                        <header className="admin-card-header bg-[#161616]">
                            <h2 className="text-xs uppercase tracking-widest font-bold">
                                {editingProject?.id ? 'Edit Project' : 'Tambah Project Baru'}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white text-xl leading-none">&times;</button>
                        </header>
                        <form onSubmit={handleSave} className="admin-card-body space-y-6">
                            <div className="admin-form-row">
                                <label>Judul Project</label>
                                <input
                                    required
                                    className="outline-none focus:border-[var(--accent)]"
                                    value={editingProject?.title || ''}
                                    onChange={e => setEditingProject({ ...editingProject, title: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-row">
                                <label>Deskripsi Singkat</label>
                                <textarea
                                    rows={3}
                                    className="w-full bg-[#080808] border border-[#2a2a2a] p-3 text-sm text-[#f0ede8] outline-none focus:border-[var(--accent)]"
                                    value={editingProject?.description || ''}
                                    onChange={e => setEditingProject({ ...editingProject, description: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-row">
                                <label>Stack (Pisah dengan koma)</label>
                                <input
                                    placeholder="React, Next.js, Supabase"
                                    className="outline-none focus:border-[var(--accent)]"
                                    value={editingProject?.stack?.map(s => s.name).join(', ') || ''}
                                    onChange={e => {
                                        const names = e.target.value.split(',').map(n => n.trim()).filter(Boolean);
                                        setEditingProject({ ...editingProject, stack: names.map(n => ({ name: n })) });
                                    }}
                                />
                            </div>
                            <div className="admin-form-row">
                                <label>Link URL / Demo</label>
                                <input
                                    className="outline-none focus:border-[var(--accent)]"
                                    placeholder="https://example.com"
                                    value={editingProject?.href || ''}
                                    onChange={e => setEditingProject({ ...editingProject, href: e.target.value })}
                                />
                            </div>
                            <div className="admin-form-actions pt-4">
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
                                    {formLoading ? 'Menyimpan...' : 'Simpan Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
