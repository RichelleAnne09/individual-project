import React, { useState } from 'react';

export default function ViewspotGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPhoto, setNewPhoto] = useState({ title: '', location: '', src: '', description: '', date: '', category: '' });
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const [photos, setPhotos] = useState([
    {
      id: 1,
      src: '/image/photo1.jpg',
      title: 'Ligtasin Beach Resort',
      location: 'Lian, Batangas',
      description: 'A beautiful beach resort with crystal clear waters and white sand.',
      date: '2024-01-15',
      category: 'Beach'
    },
    {
      id: 2,
      src: '/image/photo2.jpg',
      title: 'Anilao Sunset ',
      location: 'Batangas',
      description: 'Stunning sunset view overlooking the ocean.',
      date: '2024-02-20',
      category: 'Sunset'
    },
    {
      id: 3,
      src: '/image/photo3.jpg',
      title: 'Cong Dong Dam Mt Arayat Pampanga',
      location: 'Arayat Pampanga',
      description: 'Scenic dam surrounded by lush mountains.',
      date: '2024-03-10',
      category: 'Nature'
    },
    {
      id: 4,
      src: '/image/photo4.jpg',
      title: 'Boardwalk View Beach Resort',
      location: 'Calatagan,Batangas',
      description: 'Perfect spot for relaxation with boardwalk access.',
      date: '2024-04-05',
      category: 'Beach'
    },
    {
      id: 5,
      src: '/image/photo5.webp',
      title: '  Calatagan Resort Beach',
      location: 'Batangas',
      description: 'Pristine beach resort ideal for family getaways.',
      date: '2024-05-12',
      category: 'Beach'
    },
    {
      id: 6,
      src: '/image/photo6.jpg',
      title: 'Sunset in Masasa Beach Tingloy, Batangas',
      location: ' Batangas',
      description: 'Golden hour at one of Batangas most beautiful beaches.',
      date: '2024-06-18',
      category: 'Sunset'
    },
    {
      id: 7,
      src: '/image/photo7.jpg',
      title: 'Taal lake View',
      location: 'Taal, Batangas',
      description: 'Breathtaking view of Taal Lake and volcano.',
      date: '2024-07-22',
      category: 'Nature'
    },
    {
      id: 8,
      src: '/image/photo8.jpg',
      title: 'Puerto Princesa Beach ',
      location: 'Philippines',
      description: 'Tropical paradise with turquoise waters.',
      date: '2024-08-30',
      category: 'Beach'
    },
    {
      id: 9,
      src: '/image/photo9.jpg',
      title: 'Beach Paradise',
      location: 'Philippines',
      description: 'A hidden gem beach destination.',
      date: '2024-09-14',
      category: 'Beach'
    }
  ]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
        setNewPhoto({...newPhoto, src: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPhoto = () => {
    if (newPhoto.title && newPhoto.location && newPhoto.src) {
      const photo = {
        id: photos.length + 1,
        ...newPhoto
      };
      setPhotos([...photos, photo]);
      setNewPhoto({ title: '', location: '', src: '', description: '', date: '', category: '' });
      setUploadedFile(null);
      setPreviewUrl('');
      setShowAddModal(false);
    }
  };

  const handleDeletePhoto = (photoId) => {
    setPhotos(photos.filter(p => p.id !== photoId));
    setSelectedPhoto(null);
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setNewPhoto({ title: '', location: '', src: '', description: '', date: '', category: '' });
    setUploadedFile(null);
    setPreviewUrl('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-rose-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-pink-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        
        {/* Diagonal stripes pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.5) 35px, rgba(255,255,255,.5) 70px)',
          }}></div>
        </div>
        
        {/* Decorative dots pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, #ec4899 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-pink-500 via-pink-600 to-pink-500 shadow-2xl sticky top-0 z-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo and Title Section */}
            <div className="flex items-center gap-5">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-pink-500 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-75"></div>
                <div className="relative bg-white/95 backdrop-blur-sm p-5 rounded-3xl shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span className="text-5xl">📸</span>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-6xl md:text-7xl font-black text-white drop-shadow-2xl tracking-tight bg-gradient-to-r from-white to-pink-100 bg-clip-text">
                   View Shot Photography
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-1 w-12 bg-gradient-to-r from-pink-200 to-pink-300 rounded-full"></div>
                  <p className="text-xl text-white/95 font-bold tracking-wide">
                     Capture Life's Magic
                  </p>
                </div>
              </div>
            </div>
            
            {/* Add Photo Button */}
            <button 
              onClick={() => setShowAddModal(true)}
              className="group relative bg-white text-pink-600 px-10 py-5 rounded-full font-black text-lg shadow-2xl hover:shadow-pink-400/50 transition-all hover:scale-110 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 group-hover:text-white transition-colors flex items-center gap-3">
                <span className="text-2xl group-hover:rotate-180 transition-transform duration-500">+</span>
                <span>Add Photo</span>
              </span>
            </button>
          </div>
        </div>
        
        {/* Bottom decorative waves */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="h-1 bg-gradient-to-r from-pink-300 via-pink-400 to-pink-300"></div>
          <div className="h-1 bg-gradient-to-r from-pink-400 via-pink-500 to-pink-400 opacity-50"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Intro */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-pink-900 mb-3">Beautiful Places</h2>
          <p className="text-lg text-pink-700">Explore stunning photography from around the world</p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-96">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 flex items-center justify-center"><span class="text-6xl opacity-40">📸</span></div>';
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

              {/* Info */}
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-pink-900 mb-2">{photo.title}</h3>
                <div className="flex items-center gap-2 text-pink-600 mb-3">
                  <span>📍</span>
                  <span className="font-medium">{photo.location}</span>
                </div>
                {photo.category && (
                  <span className="inline-block bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {photo.category}
                  </span>
                )}
              </div>

              {/* Hover Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                  View Details
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Add Photo Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={handleCloseAddModal}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseAddModal}
              className="absolute top-4 right-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full p-2 shadow-lg transition-all"
            >
              <span className="text-xl">✕</span>
            </button>

            <h2 className="text-3xl font-bold text-pink-900 mb-6">Add New Photo</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-pink-900 font-semibold mb-2">Photo Title</label>
                <input
                  type="text"
                  value={newPhoto.title}
                  onChange={(e) => setNewPhoto({...newPhoto, title: e.target.value})}
                  placeholder="Enter photo title"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-pink-900 font-semibold mb-2">Location</label>
                <input
                  type="text"
                  value={newPhoto.location}
                  onChange={(e) => setNewPhoto({...newPhoto, location: e.target.value})}
                  placeholder="Enter location"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-pink-900 font-semibold mb-2">Upload Image File</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-pink-100 file:text-pink-700 file:font-semibold hover:file:bg-pink-200 file:cursor-pointer"
                />
                {previewUrl && (
                  <div className="mt-3">
                    <img src={previewUrl} alt="Preview" className="w-full h-48 object-cover rounded-xl shadow-md" />
                  </div>
                )}
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-pink-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-pink-600 font-semibold">OR</span>
                </div>
              </div>

              <div>
                <label className="block text-pink-900 font-semibold mb-2">Image URL</label>
                <input
                  type="text"
                  value={uploadedFile ? '' : newPhoto.src}
                  onChange={(e) => setNewPhoto({...newPhoto, src: e.target.value})}
                  placeholder="Enter image URL (e.g., /Image/photo.jpg)"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                  disabled={!!uploadedFile}
                />
              </div>

              <div>
                <label className="block text-pink-900 font-semibold mb-2">Description</label>
                <textarea
                  value={newPhoto.description}
                  onChange={(e) => setNewPhoto({...newPhoto, description: e.target.value})}
                  placeholder="Enter photo description"
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-pink-900 font-semibold mb-2">Date</label>
                  <input
                    type="date"
                    value={newPhoto.date}
                    onChange={(e) => setNewPhoto({...newPhoto, date: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-pink-900 font-semibold mb-2">Category</label>
                  <select
                    value={newPhoto.category}
                    onChange={(e) => setNewPhoto({...newPhoto, category: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-500 focus:outline-none"
                  >
                    <option value="">Select category</option>
                    <option value="Beach">Beach</option>
                    <option value="Sunset">Sunset</option>
                    <option value="Nature">Nature</option>
                    <option value="Mountain">Mountain</option>
                    <option value="City">City</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleAddPhoto}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 px-6 rounded-xl font-bold shadow-lg transition-all mt-6"
              >
                Add Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 bg-pink-500 hover:bg-pink-600 text-white rounded-full p-3 shadow-lg transition-all"
            >
              <span className="text-xl">✕</span>
            </button>

            {/* Image */}
            <div className="h-[600px] overflow-hidden">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 flex items-center justify-center"><span class="text-9xl opacity-40">📸</span></div>';
                }}
              />
            </div>

            {/* Modal Info */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-pink-900 mb-4">{selectedPhoto.title}</h2>
              <div className="flex items-center gap-3 text-lg text-pink-700 mb-6">
                <span className="text-2xl">📍</span>
                <span className="font-semibold">{selectedPhoto.location}</span>
              </div>
              
              {/* Details Section */}
              <div className="bg-pink-50 rounded-2xl p-6 mb-6 space-y-4">
                <h3 className="text-xl font-bold text-pink-900 mb-3 flex items-center gap-2">
                  <span>📋</span>
                  Details
                </h3>
                
                {selectedPhoto.description && (
                  <div>
                    <p className="text-pink-800 leading-relaxed">{selectedPhoto.description}</p>
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {selectedPhoto.date && (
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-pink-600 text-sm font-semibold mb-1">📅 Date</p>
                      <p className="text-pink-900 font-bold">{new Date(selectedPhoto.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  )}
                  
                  {selectedPhoto.category && (
                    <div className="bg-white rounded-xl p-3">
                      <p className="text-pink-600 text-sm font-semibold mb-1">🏷️ Category</p>
                      <p className="text-pink-900 font-bold">{selectedPhoto.category}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex gap-3">
                <button className="flex-1 bg-pink-100 hover:bg-pink-200 text-pink-900 py-3 px-6 rounded-xl font-bold transition-all">
                  <span className="mr-2">❤️</span>
                  Like
                </button>
                <button 
                  onClick={() => handleDeletePhoto(selectedPhoto.id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-xl font-bold shadow-lg transition-all">
                  <span className="mr-2">🗑️</span>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative bg-white/80 backdrop-blur-sm border-t border-pink-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-2xl">📷</span>
            <span className="text-xl font-bold text-pink-900">Photography View Shot</span>
          </div>
          <p className="text-pink-700">© 2024 Photography View Shot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}