import { useEffect, useState } from "react";

const Image = ({ numPhotos }) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!numPhotos) return;

    setLoading(true);

    fetch(`https://picsum.photos/v2/list?limit=${numPhotos}`)
      .then(res => res.json())
      .then(data => {
        setPhotos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [numPhotos]);

  if (loading) {
    return <p className="text-center mt-4">Loading photos...</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {photos.map(photo => (
        <img
          key={photo.id}
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-48 object-cover rounded-md shadow-md"
        />
      ))}
    </div>
  );
};

export default Image;
