import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  in_stock?: boolean;
  rating?: number;
  image_url?: string;
  image_urls?: string[];
  popular?: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'donuts',
    price: '',
    stock: '',
    description: ''
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [existingImageUrls, setExistingImageUrls] = useState<string[]>([]);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: true });
      if (error) {
        console.error('Error loading products:', error.message);
        return;
      }
      if (!mounted) return;
      setProducts((data || []).map((p: any) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: Number(p.price),
        description: p.description,
        in_stock: p.in_stock,
        rating: p.rating,
        image_url: p.image_url,
        image_urls: p.image_urls || [],
        popular: p.popular
      })));
    };

    load();
    return () => { mounted = false };
  }, []);

  // handlers complete; now render

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: '', category: 'donuts', price: '', stock: '', description: '' });
    setShowForm(true);
  };

  const handleEditClick = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      stock: product.in_stock ? '10' : '0',
      description: product.description
    });
    setExistingImageUrls(product.image_urls || (product.image_url ? [product.image_url] : []));
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      console.error('Delete error', error);
      alert('Error deleting product');
      return;
    }
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    (async () => {
      try {
        // Handle image uploads (if any files selected)
        const uploadedUrls: string[] = [];
        const bucket = 'product-images';

        if (selectedFiles && selectedFiles.length > 0) {
          for (const file of selectedFiles) {
            const filePath = `${Date.now()}_${file.name}`;
            const { error: uploadErr } = await supabase.storage.from(bucket).upload(filePath, file as any);
            if (uploadErr) {
              console.error('Upload error', uploadErr);
              // show a helpful message to the admin UI so it's clear what's wrong
              alert('Image upload failed: ' + (uploadErr.message || JSON.stringify(uploadErr)));
              return;
            }
            const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(filePath);
            if (publicData && publicData.publicUrl) uploadedUrls.push(publicData.publicUrl);
          }
        }

        const finalImageUrls = [...(existingImageUrls || []), ...uploadedUrls];

        if (editingId) {
          const { error } = await supabase.from('products').update({
            name: formData.name,
            category: formData.category,
            price: parseFloat(formData.price),
            description: formData.description,
            in_stock: Number(formData.stock) > 0,
            image_urls: finalImageUrls
          }).eq('id', editingId);

          if (error) throw error;
        } else {
          const { error } = await supabase.from('products').insert([{ 
            name: formData.name,
            category: formData.category,
            price: parseFloat(formData.price),
            description: formData.description,
            in_stock: Number(formData.stock) > 0,
            image_urls: finalImageUrls
          }]);

          if (error) throw error;
        }

        // reload
        const { data } = await supabase.from('products').select('*').order('created_at', { ascending: true });
        setProducts((data || []).map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: Number(p.price),
          description: p.description,
          in_stock: p.in_stock
        })));
        setShowForm(false);
        setSelectedFiles([]);
        setExistingImageUrls([]);
      } catch (err: any) {
        console.error('Product save error', err);
        const msg = err && (err.message || err.error_description || JSON.stringify(err));
        alert('Error saving product: ' + (msg || 'See console for details'));
      }
    })();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products Inventory</h2>
          <p className="text-gray-600 mt-1">Manage your product catalog</p>
        </div>
        <button
          onClick={handleAddClick}
          className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
        >
          <Plus size={20} />
          <span>Add Product</span>
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full animate-slide-up">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                >
                  <option value="donuts">Donuts</option>
                  <option value="cakes">Cakes</option>
                  <option value="cookies">Cookies</option>
                  <option value="merchandise">Merchandise</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600 h-24 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Images (min 1, up to 6)</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = e.target.files ? Array.from(e.target.files) : [];
                    setSelectedFiles(files);
                  }}
                  className="w-full"
                />

                {existingImageUrls.length > 0 && (
                  <div className="mt-2 flex gap-2 overflow-x-auto">
                    {existingImageUrls.map((u, i) => (
                      <img key={i} src={u} alt={`img-${i}`} className="w-20 h-20 object-cover rounded-md shadow" />
                    ))}
                  </div>
                )}

                {selectedFiles.length > 0 && (
                  <div className="mt-2 flex gap-2 overflow-x-auto">
                    {selectedFiles.map((f, i) => (
                      <div key={i} className="w-20 h-20 rounded-md bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                        {f.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Name</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Category</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Price</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Stock</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Sales</th>
                <th className="text-center py-4 px-6 text-gray-700 font-semibold text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <tr
                    key={product.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="py-4 px-6 font-medium text-gray-900">{product.name}</td>
                    <td className="py-4 px-6 capitalize text-gray-700">{product.category}</td>
                    <td className="py-4 px-6 font-bold text-gray-900">${product.price.toFixed(2)}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          product.in_stock
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {product.in_stock ? 'In stock' : 'Out of stock'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{product.rating ?? '-'}</td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleEditClick(product)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 px-6 text-center text-gray-500">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
