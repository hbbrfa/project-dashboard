import { Plus, Search, Filter, Edit, Trash2, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

const initialProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    category: 'Smartphone',
    price: 'Rp 21.999.000',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1741061963569-9d0ef54d10d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzY3NjAxNDI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphone',
    price: 'Rp 19.999.000',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1741061963569-9d0ef54d10d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzY3NjAxNDI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: 'Logitech MX Master 3S',
    category: 'Mouse',
    price: 'Rp 1.599.000',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vdXNlfGVufDF8fHx8MTc2NzU3Nzc0OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    name: 'Razer DeathAdder V3',
    category: 'Mouse',
    price: 'Rp 899.000',
    stock: 38,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vdXNlfGVufDF8fHx8MTc2NzU3Nzc0OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    name: 'Keychron K8 Pro',
    category: 'Keyboard',
    price: 'Rp 1.899.000',
    stock: 28,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXlib2FyZCUyMGdhbWluZ3xlbnwxfHx8fDE3Njc2NzQzNDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    name: 'Corsair K70 RGB',
    category: 'Keyboard',
    price: 'Rp 2.499.000',
    stock: 19,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXlib2FyZCUyMGdhbWluZ3xlbnwxfHx8fDE3Njc2NzQzNDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    name: 'MacBook Pro M3',
    category: 'Laptop',
    price: 'Rp 34.999.000',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3Njc2NDA1NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 8,
    name: 'ASUS ROG Zephyrus G14',
    category: 'Laptop',
    price: 'Rp 28.999.000',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3Njc2NDA1NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const categories = ['Semua', 'Smartphone', 'Mouse', 'Keyboard', 'Laptop'];

export function ProductPage() {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(initialProducts);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Smartphone',
    price: '',
    stock: '',
    imageUrl: '',
  });

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddProduct = () => {
    if (!formData.name || !formData.price || !formData.stock) {
      alert('Mohon isi semua field yang wajib!');
      return;
    }

    const newProduct = {
      id: products.length + 1,
      name: formData.name,
      category: formData.category,
      price: formData.price.startsWith('Rp') ? formData.price : `Rp ${formData.price}`,
      stock: parseInt(formData.stock),
      image: formData.imageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    };

    setProducts([...products, newProduct]);
    setShowAddModal(false);
    setFormData({
      name: '',
      category: 'Smartphone',
      price: '',
      stock: '',
      imageUrl: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-80 pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg transition-all ${
                showFilter
                  ? 'bg-teal-500/20 border-teal-500/50 text-teal-400'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
              {selectedCategory !== 'Semua' && (
                <span className="ml-1 px-2 py-0.5 bg-teal-500 text-white text-xs rounded-full">
                  1
                </span>
              )}
            </button>
            
            {/* Filter Dropdown */}
            {showFilter && (
              <div className="absolute top-full mt-2 left-0 w-64 bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-xl shadow-2xl p-4 z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Filter Kategori</h3>
                  <button
                    onClick={() => setShowFilter(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setShowFilter(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                        selectedCategory === category
                          ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 font-semibold'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                {selectedCategory !== 'Semua' && (
                  <button
                    onClick={() => setSelectedCategory('Semua')}
                    className="w-full mt-4 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium rounded-lg transition-all"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all">
          <Plus className="w-5 h-5" />
          <span className="text-sm font-semibold">Tambah Produk</span>
        </button>
      </div>

      {/* Active Filters */}
      {selectedCategory !== 'Semua' && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Filter aktif:</span>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded-lg">
            <span className="text-sm text-teal-400 font-medium">{selectedCategory}</span>
            <button
              onClick={() => setSelectedCategory('Semua')}
              className="text-teal-400 hover:text-teal-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Products Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">
          Menampilkan <span className="text-white font-semibold">{filteredProducts.length}</span> produk
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] rounded-xl border border-white/10 overflow-hidden shadow-xl hover:shadow-2xl hover:border-white/20 transition-all group"
            >
              <div className="aspect-square overflow-hidden bg-white/5">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 bg-teal-500/20 text-teal-400 text-xs font-semibold rounded">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-3 line-clamp-2">{product.name}</h3>
                <div className="mb-4 space-y-2">
                  <span className="block text-lg font-bold text-teal-400">{product.price}</span>
                  <span className="block text-sm text-gray-400">
                    Stok: <span className="text-white font-semibold">{product.stock}</span>
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all">
                    <Edit className="w-4 h-4" />
                    <span className="text-sm font-medium">Edit</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-4 flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-white font-semibold mb-2">Produk tidak ditemukan</h3>
            <p className="text-gray-400 text-sm">Coba ubah filter atau kata kunci pencarian</p>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#0f1629] to-[#0a0f1e] border border-white/10 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white">Tambah Produk Baru</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nama Produk <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: iPhone 15 Pro Max"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Kategori <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                >
                  <option value="Smartphone">Smartphone</option>
                  <option value="Mouse">Mouse</option>
                  <option value="Keyboard">Keyboard</option>
                  <option value="Laptop">Laptop</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Harga <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Contoh: 21.999.000"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Stok <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="Contoh: 15"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  URL Gambar (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-white/10">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleAddProduct}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/20 transition-all"
              >
                Tambah Produk
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}