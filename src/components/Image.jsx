import { useEffect, useState } from "react";

const Image = ({ numPhotos }) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!numPhotos) {
      setPhotos([]);
      return;
    }

    setLoading(true);
    setError(null);

    const fetchPromises = Array.from({ length: numPhotos }, (_, index) => 
      fetch(`https://picsum.photos/400/300?random=${Date.now() + index}`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch image');
          return res.blob();
        })
        .then(blob => ({
          id: Date.now() + index,
          url: URL.createObjectURL(blob),
          author: "Unknown"
        }))
    );

    Promise.all(fetchPromises)
      .then(data => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
        setPhotos([]);
      });

    return () => {
      const currentPhotos = photos;
      currentPhotos.forEach(photo => {
        if (photo.url && photo.url.startsWith('blob:')) {
          URL.revokeObjectURL(photo.url);
        }
      });
    };
  }, [numPhotos]);

  if (loading) {
    return <p className="text-center mt-4">Loading photos...</p>;
  }

  if (error) {
    return <p className="text-center mt-4 text-red-500">Error: {error}</p>;
  }

  if (photos.length === 0 && numPhotos) {
    return <p className="text-center mt-4">No photos to display</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {photos.map(photo => (
        <img
          key={photo.id}
          src={photo.url}
          alt={photo.author}
          className="w-full h-48 object-cover rounded-md shadow-md"
          onError={(e) => {
            console.error("Failed to load image:", photo.url);
            e.target.src = `https://picsum.photos/400/300?random=${Math.random()}`;
          }}
        />
      ))}
    </div>
  );
};

export default Image;