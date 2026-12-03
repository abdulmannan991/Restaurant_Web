"use client"

import { useState } from 'react';
import Image from 'next/image';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CATEGORIES } from '@/lib/constants';
import { useMenu } from '@/context/MenuContext';
import { useToast } from '@/context/ToastContext';
import type { MenuItem } from '@/lib/types';
import {
    EditorialInput,
    EditorialLabel,
    MagneticButton,
    SPRING_TACTILE,
    EASE_EXPO,
} from '@/components/ui/MotionPrimitives';

interface AddEditModalProps {
    onClose: () => void;
    onSave: (item: MenuItem) => void;
    editItem?: MenuItem | null;
}

function AddEditModal({ onClose, onSave, editItem }: AddEditModalProps) {
    const shouldReduceMotion = useReducedMotion();
    const [formData, setFormData] = useState(() =>
        editItem
            ? {
                  name: editItem.name,
                  price: editItem.price.toString(),
                  category: editItem.category,
                  rating: editItem.rating,
                  image: editItem.image,
                  description: editItem.description,
                  discount: editItem.discount ? editItem.discount.toString() : '',
              }
            : {
                  name: '',
                  price: '',
                  category: 'Main Course',
                  rating: 4.5,
                  image: '',
                  description: '',
                  discount: '',
              }
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const item: MenuItem = {
            id: editItem?.id || Date.now(),
            name: formData.name,
            price: parseFloat(formData.price),
            category: formData.category,
            rating: formData.rating,
            image: formData.image,
            description: formData.description,
            discount: formData.discount ? parseInt(formData.discount) : undefined,
        };
        onSave(item);
        onClose();
    };

    return (
        <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_EXPO }}
            data-lenis-prevent
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 8 }}
                transition={SPRING_TACTILE}
                role="dialog"
                aria-modal="true"
                aria-labelledby="menu-item-modal-title"
                className="bg-obsidian-900 border border-[var(--border-gold)] rounded-[var(--radius-lg)] p-6 sm:p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[var(--shadow-card)]"
            >
                <div className="flex items-center justify-between mb-7">
                    <h2 id="menu-item-modal-title" className="font-display text-3xl font-semibold text-ivory">
                        {editItem ? 'Edit Dish' : 'Add New Dish'}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-stone hover:text-ivory hover:bg-obsidian-800 transition cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <EditorialLabel>Item Name</EditorialLabel>
                            <EditorialInput
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Grilled Salmon"
                            />
                        </div>

                        <div>
                            <EditorialLabel>Category</EditorialLabel>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full min-h-[48px] bg-obsidian-950/90 border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-4 py-3 text-ivory focus:outline-none focus:border-gold-400 transition"
                            >
                                {CATEGORIES.filter(c => c !== 'All').map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <EditorialLabel>Price (Rs)</EditorialLabel>
                            <EditorialInput
                                type="number"
                                step="0.01"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                placeholder="24.99"
                            />
                        </div>

                        <div>
                            <EditorialLabel>Discount (%) - Optional</EditorialLabel>
                            <EditorialInput
                                type="number"
                                min="0"
                                max="100"
                                value={formData.discount}
                                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div>
                        <EditorialLabel>Image URL</EditorialLabel>
                        <EditorialInput
                            type="url"
                            required
                            value={formData.image}
                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <div>
                        <EditorialLabel>Description</EditorialLabel>
                        <textarea
                            required
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-obsidian-950/90 border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-4 py-3 text-ivory placeholder:text-[#665f55] focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 transition resize-none"
                            placeholder="Delicious grilled salmon with herbs..."
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <MagneticButton
                            type="submit"
                            variant="primary"
                            className="flex-1 py-3.5 text-xs uppercase tracking-[0.16em] font-bold"
                        >
                            {editItem ? 'Update Item' : 'Add Item'}
                        </MagneticButton>
                        <MagneticButton
                            type="button"
                            onClick={onClose}
                            variant="subtle"
                            className="flex-1 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
                        >
                            Cancel
                        </MagneticButton>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
}

export default function MenuManagement() {
    const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useMenu();
    const { showToast } = useToast();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [editItem, setEditItem] = useState<MenuItem | null>(null);

    const handleAddItem = (item: MenuItem) => {
        addMenuItem(item);
        showToast(`${item.name} added successfully!`, 'success');
    };

    const handleEditItem = (item: MenuItem) => {
        updateMenuItem(item);
        setEditItem(null);
        showToast(`${item.name} updated successfully!`, 'success');
    };

    const handleDeleteItem = (id: number) => {
        const item = menuItems.find(i => i.id === id);
        if (confirm('Are you sure you want to delete this item?')) {
            deleteMenuItem(id);
            showToast(`${item?.name || 'Item'} deleted successfully!`, 'success');
        }
    };

    const filteredItems = selectedCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ivory">
                        Menu Catalogue
                    </h2>
                    <p className="text-stone text-sm">
                        {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'} displayed
                    </p>
                </div>
                <MagneticButton
                    onClick={() => { setEditItem(null); setShowModal(true); }}
                    variant="primary"
                    className="px-6 py-3 text-xs uppercase tracking-[0.16em] font-bold self-start sm:self-auto"
                >
                    <Plus size={16} />
                    <span>Add New Item</span>
                </MagneticButton>
            </div>

            <div className="flex gap-2.5 flex-wrap">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`min-h-[44px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition cursor-pointer border ${selectedCategory === cat
                            ? 'bg-gold-400 text-obsidian-950 border-gold-300 shadow-[var(--shadow-glow)]'
                            : 'bg-obsidian-900 text-stone border-[var(--border-subtle)] hover:text-ivory hover:border-[var(--border-gold)]'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                    <div
                        key={item.id}
                        className="bg-obsidian-900 border border-[var(--border-subtle)] hover:border-[var(--border-gold)] rounded-[var(--radius-md)] overflow-hidden transition-colors shadow-[var(--shadow-card)] flex flex-col"
                    >
                        <div className="relative h-48 editorial-photo">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                unoptimized
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover"
                            />
                            {item.discount ? (
                                <div className="absolute top-3 right-3 z-10 bg-[#b83b35] text-ivory px-3 py-1 rounded-full font-mono text-xs font-bold">
                                    -{item.discount}%
                                </div>
                            ) : null}
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                            <div className="text-sage-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5">
                                {item.category}
                            </div>
                            <h3 className="font-display text-xl font-semibold text-ivory mb-2">{item.name}</h3>
                            <p className="text-stone text-sm mb-4 line-clamp-2 leading-relaxed">{item.description}</p>
                            <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] space-y-4">
                                <div className="font-mono text-xl font-bold text-gold-400 tabular-nums">
                                    Rs {item.price.toFixed(2)}
                                </div>
                                <div className="flex gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => { setEditItem(item); setShowModal(true); }}
                                        className="flex-1 min-h-[44px] py-2 bg-obsidian-800 hover:bg-[#27231e] border border-[var(--border-subtle)] text-ivory text-xs uppercase tracking-wider font-semibold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <Edit size={15} /> Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteItem(item.id)}
                                        className="flex-1 min-h-[44px] py-2 bg-[#d95b54]/10 hover:bg-[#d95b54]/20 border border-[#d95b54]/30 text-[#e87972] text-xs uppercase tracking-wider font-semibold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <Trash2 size={15} /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {showModal && (
                    <AddEditModal
                        key={editItem ? `edit-${editItem.id}` : 'create'}
                        onClose={() => { setShowModal(false); setEditItem(null); }}
                        onSave={editItem ? handleEditItem : handleAddItem}
                        editItem={editItem}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
