"use client";
import { useState, useEffect } from "react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  category: string;
};

export default function AdminMenu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [formData, setFormData] = useState<Partial<MenuItem>>({ name: '', description: '', price: 0, category: 'Noodles', imageUrl: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchItems = () => {
    fetch("/api/menu")
      .then(res => res.json())
      .then(data => setItems(data));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await fetch(`/api/menu/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } else {
      await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }
    setFormData({ name: '', description: '', price: 0, category: 'Noodles', imageUrl: '' });
    setEditingId(null);
    fetchItems();
  };

  const handleEdit = (item: MenuItem) => {
    setFormData(item);
    setEditingId(item.id);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      await fetch(`/api/menu/${id}`, { method: "DELETE" });
      fetchItems();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Menu Management</h1>

      <div className="bg-white p-4 rounded shadow mb-8">
        <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Item' : 'Add New Item'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input required type="text" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea required className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Price</label>
              <input required type="number" step="0.01" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" value={formData.price || 0} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
            </div>
            <div>
              <label className="block text-sm font-medium">Category</label>
              <select className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" value={formData.category || 'Noodles'} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option>Noodles</option>
                <option>Appetizers</option>
                <option>Drinks</option>
                <option>Desserts</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input type="text" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
          </div>
          <div className="flex space-x-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editingId ? 'Update' : 'Add'} Item</button>
            {editingId && <button type="button" onClick={() => {setEditingId(null); setFormData({ name: '', description: '', price: 0, category: 'Noodles', imageUrl: '' })}} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Item</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500 truncate w-64">{item.description}</div>
                </td>
                <td className="p-4">{item.category}</td>
                <td className="p-4">${item.price.toFixed(2)}</td>
                <td className="p-4 space-x-2">
                  <button onClick={() => handleEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">No menu items found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
