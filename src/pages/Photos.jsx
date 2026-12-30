import { useState } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const galleryPhotos = Array.from({ length: 17 }, (_, i) => ({
  src: `${import.meta.env.BASE_URL}images/gallery/photo_${i + 3}.jpg`
}));

export default function Photos() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <div className="tab-pane photos-pane">
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={galleryPhotos}
      />

      <div className="gallery-grid">
        {galleryPhotos.map((photo, idx) => (
          <div
            key={idx}
            className="gallery-item"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
          >
            <img src={photo.src} alt={`Wedding ${idx + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
