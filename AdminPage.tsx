import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import { useNavigate } from 'react-router-dom';

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '', // We will paste a URL here (e.g., from Google Images)
    specialty: '',
    category: 'Wedding'
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('products')
      .insert([
        {
          name: formData.name,
          price: Number(formData.price),
          image: formData.image,
          specialty: formData.specialty,
          category: formData.category
        }
      ]);

    if (error) {
      alert("Error adding product: " + error.message);
    } else {
      alert("Product Added Successfully!");
      setFormData({ name: '', price: '', image: '', specialty: '', category: 'Wedding' }); // Clear form
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 px-4 bg-stone-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg border border-royal-gold">
        <h1 className="font-display text-3xl text-royal-deep mb-6 text-center">Add New Saree</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required name="name" placeholder="Saree Name" value={formData.name} onChange={handleChange} className="w-full p-3 border rounded" />
          
          <input required name="price" type="number" placeholder="Price (₹)" value={formData.price} onChange={handleChange} className="w-full p-3 border rounded" />
          
          <input required name="specialty" placeholder="Specialty (e.g., Pure Silk)" value={formData.specialty} onChange={handleChange} className="w-full p-3 border rounded" />
          
          {/* For now, we paste an Image Link. Later we can build file upload. */}
          <input required name="image" placeholder="Image URL (Right click image -> Copy Image Address)" value={formData.image} onChange={handleChange} className="w-full p-3 border rounded" />
          
          <select name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border rounded bg-white">
            <option>Wedding</option>
            <option>Party Wear</option>
            <option>Casual</option>
          </select>

          <button disabled={loading} className="w-full bg-royal-gold text-white font-bold py-3 rounded hover:bg-opacity-90">
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </form>
        
        <button onClick={() => navigate('/')} className="mt-4 w-full text-center text-stone-500 hover:text-royal-deep">
          Back to Home
        </button>
      </div>
    </div>
  );
};