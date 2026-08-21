'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Photo = { src: string; alt: string };

const makePhotos = (start: number, end: number, label: string): Photo[] =>
  Array.from({ length: end - start + 1 }, (_, offset) => {
    const number = start + offset;
    return {
      src: `/heard/heard-${String(number).padStart(2, '0')}.jpg`,
      alt: `${label}, view ${offset + 1}`,
    };
  });

const groups = [
  { title: 'Arrival', note: 'The restored 1916 exterior and two private entries.', photos: makePhotos(1, 4, 'Heard Avenue exterior') },
  { title: 'Main living spaces', note: 'Bright rooms, original proportions and an easy connection between living and dining.', photos: makePhotos(5, 10, 'Main residence living and dining area') },
  { title: 'Main kitchen', note: 'An updated kitchen with generous storage, full-size appliances and practical work surfaces.', photos: makePhotos(11, 21, 'Main residence kitchen and hall') },
  { title: 'Rest & reset', note: 'Quiet bedrooms, two baths across the property and a restrained coastal palette.', photos: makePhotos(22, 29, 'Main residence bedroom or bathroom') },
  { title: 'Porches & grounds', note: 'Deep porches, mature trees and a private backyard on a third of an acre.', photos: makePhotos(30, 37, 'Heard Avenue porch and grounds') },
  { title: 'Private suite', note: 'A compact second residence with its own living area, kitchen and bedroom.', photos: makePhotos(38, 42, 'Private suite') },
];

const photos = groups.flatMap((group) => group.photos);

export function HeardExperience() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((activeIndex + 1) % photos.length);
      if (event.key === 'ArrowLeft') setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  const openPhoto = (src: string) => setActiveIndex(photos.findIndex((photo) => photo.src === src));

  return (
    <>
      <section className="heard-gallery" aria-labelledby="gallery-title" data-reveal>
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">42 photographs</p>
            <h2 id="gallery-title">Walk through Heard.</h2>
          </div>
          <button className="text-button" type="button" onClick={() => setActiveIndex(0)}>See all photos <span>↗</span></button>
        </div>
        <div className="gallery-collage">
          {[0, 4, 10, 21, 38].map((index) => (
            <button type="button" className={`collage-item collage-item-${index}`} key={photos[index].src} onClick={() => setActiveIndex(index)} aria-label={`Open ${photos[index].alt}`}>
              <Image src={photos[index].src} alt={photos[index].alt} fill sizes="(max-width: 800px) 100vw, 45vw" />
            </button>
          ))}
        </div>
      </section>

      <section className="photo-tour" aria-labelledby="tour-title">
        <div className="tour-heading" data-reveal>
          <p className="eyebrow">Photo tour</p>
          <h2 id="tour-title">Room by room.</h2>
        </div>
        {groups.map((group, groupIndex) => {
          const firstGlobalIndex = groups.slice(0, groupIndex).reduce((sum, item) => sum + item.photos.length, 0);
          return (
            <article className="tour-stop" key={group.title} data-reveal>
              <div className="tour-stop-copy">
                <span>{String(groupIndex + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
                <p>{group.note}</p>
                <button className="text-button" type="button" onClick={() => setActiveIndex(firstGlobalIndex)}>See all photos <span>→</span></button>
              </div>
              <div className="tour-photo-grid">
                {group.photos.map((photo) => (
                  <button type="button" className="tour-photo" key={photo.src} onClick={() => openPhoto(photo.src)} aria-label={`Open ${photo.alt}`}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 50vw, 25vw" />
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Heard Avenue photo viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
          <div className="lightbox-toolbar">
            <span>{activeIndex + 1} / {photos.length}</span>
            <button type="button" onClick={() => setActiveIndex(null)} aria-label="Close photo viewer">Close ×</button>
          </div>
          <div className="lightbox-image">
            <Image src={photos[activeIndex].src} alt={photos[activeIndex].alt} fill sizes="95vw" priority />
          </div>
          <button className="lightbox-nav lightbox-prev" type="button" onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)} aria-label="Previous photo">←</button>
          <button className="lightbox-nav lightbox-next" type="button" onClick={() => setActiveIndex((activeIndex + 1) % photos.length)} aria-label="Next photo">→</button>
          <p className="lightbox-caption">{photos[activeIndex].alt}</p>
        </div>
      )}
    </>
  );
}
