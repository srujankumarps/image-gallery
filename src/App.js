import React, { useState } from 'react';
import './App.css';

function App() {
  // Sample image data
  const images = [
    {
      id: 1,
      url: 'https://picsum.photos/id/1015/400/300',
      title: 'Mountain Landscape'
    },
    {
      id: 2,
      url: 'https://picsum.photos/id/1018/400/300',
      title: 'Valley View'
    },
    {
      id: 3,
      url: 'https://picsum.photos/id/1043/400/300',
      title: 'Waterfall'
    },
    {
      id: 4,
      url: 'https://picsum.photos/id/100/400/300',
      title: 'Camera'
    }
  ];

  // State to store clicked image info
  const [selectedImage, setSelectedImage] = useState(null);

  // Handle image click
  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  // Handle URL click - opens in new tab
  const handleUrlClick = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div className="App">
      <h1>Simple Image Gallery</h1>
      
      {/* Gallery Section */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
        {images.map((image) => (
          <div 
            key={image.id}
            onClick={() => handleImageClick(image)}
            style={{ cursor: 'pointer' }}
          >
            <img 
              src={image.url} 
              alt={image.title}
              style={{ width: '200px', height: '150px', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>

      {/* Image Information Section */}
      {selectedImage && (
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          border: '1px solid #ccc',
          backgroundColor: '#f9f9f9'
        }}>
          <h2>Clicked Image Information:</h2>
          <p><strong>Image ID:</strong> {selectedImage.id}</p>
          <p><strong>Title:</strong> {selectedImage.title}</p>
          <p><strong>Image URL:</strong> 
            <span 
              onClick={() => handleUrlClick(selectedImage.url)}
              style={{ 
                color: 'blue', 
                cursor: 'pointer',
                textDecoration: 'underline',
                marginLeft: '5px'
              }}
            >
              {selectedImage.url}
            </span>
          </p>
          <img 
            src={selectedImage.url} 
            alt={selectedImage.title}
            style={{ width: '300px', height: '200px', objectFit: 'cover', marginTop: '10px' }}
          />
        </div>
      )}
    </div>
  );
}

export default App;