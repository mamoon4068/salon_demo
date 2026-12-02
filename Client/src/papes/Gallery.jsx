// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import "../components/Gallery.css";

// // Add your own Cloudinary URLs in the frontend .env file.
// const gallery = [
//   { id: 1, title: "Men's Haircut", image: import.meta.env.VITE_GALLERY_IMAGE_1 },
//   { id: 2, title: "Bridal Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_2 },
//   { id: 3, title: "Hair Colour", image: import.meta.env.VITE_GALLERY_IMAGE_3 },
//   { id: 4, title: "Beard Styling", image: import.meta.env.VITE_GALLERY_IMAGE_4 },
//   { id: 5, title: "Nail Art", image: import.meta.env.VITE_GALLERY_IMAGE_5 },
//   { id: 6, title: "Hair Styling", image: import.meta.env.VITE_GALLERY_IMAGE_6 },
//   { id: 7, title: "Skin Care", image: import.meta.env.VITE_GALLERY_IMAGE_7 },
//   { id: 8, title: "Party Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_8 },
//   { id: 9, title: "Hair Spa", image: import.meta.env.VITE_GALLERY_IMAGE_9 },
//   { id: 10, title: "Women's Haircut", image: import.meta.env.VITE_GALLERY_IMAGE_10 },
//   { id: 11, title: "Men's Grooming", image: import.meta.env.VITE_GALLERY_IMAGE_11 },
//   { id: 12, title: "Beauty & Wellness", image: import.meta.env.VITE_GALLERY_IMAGE_12 },
//   { id: 13, title: "Hair Highlights", image: import.meta.env.VITE_GALLERY_IMAGE_13 },
//   { id: 14, title: "Classic Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_14 },
// ];

// const words = ["Signature Style", "Perfect Hair", "Natural Beauty", "Bridal Glow"];

// export default function Gallery({ asHero = false }) {
//   const Heading = asHero ? "h1" : "h2";
//   const stageRef = useRef(null);
//   const cardsRef = useRef([]);
//   const dialogRef = useRef(null);
//   const hoverRef = useRef(false);
//   const focusRef = useRef(false);
//   const angleRef = useRef(0);
//   const wordTimeRef = useRef(0);
//   const [paused, setPaused] = useState(false);
//   const [reducedMotion, setReducedMotion] = useState(false);
//   const [wordIndex, setWordIndex] = useState(0);
//   const [selected, setSelected] = useState(null);

//   // Respect the user's device animation preference.
//   useEffect(() => {
//     const media = window.matchMedia("(prefers-reduced-motion: reduce)");
//     const update = () => setReducedMotion(media.matches);
//     update();
//     media.addEventListener("change", update);
//     return () => media.removeEventListener("change", update);
//   }, []);

//   // Move each image around an ellipse and simulate depth.
//   useEffect(() => {
//     const stage = stageRef.current;
//     if (!stage) return;

//     let width = stage.clientWidth;
//     let height = stage.clientHeight;
//     let frame;
//     let previousTime = 0;

//     const observer = new ResizeObserver(() => {
//       width = stage.clientWidth;
//       height = stage.clientHeight;
//     });
//     observer.observe(stage);

//     const animate = (time) => {
//       const delta = previousTime ? Math.min(time - previousTime, 50) : 0;
//       previousTime = time;

//       if (!paused && !selected && !reducedMotion && !hoverRef.current && !focusRef.current) {
//         angleRef.current = (angleRef.current + delta * Math.PI * 2 / 42000) % (Math.PI * 2);
//         wordTimeRef.current += delta;
//         if (wordTimeRef.current >= 3000) {
//           wordTimeRef.current %= 3000;
//           setWordIndex((index) => (index + 1) % words.length);
//         }
//       }

//       const mobile = width < 640;
//       const radiusX = width * (mobile ? 0.39 : 0.41);
//       const radiusY = height * (mobile ? 0.36 : 0.32);

//       cardsRef.current.forEach((card, index) => {
//         if (!card) return;
//         const angle = angleRef.current + index * Math.PI * 2 / gallery.length;
//         const depth = (Math.sin(angle) + 1) / 2;
//         const x = Math.cos(angle) * radiusX;
//         const y = Math.sin(angle) * radiusY;
//         const scale = 0.43 + depth * 0.57;
//         const opacity = reducedMotion ? 0.85 : 0.24 + depth * 0.76;

//         card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
//         card.style.opacity = opacity;
//         card.style.zIndex = Math.round(depth * 100) + 1;
//       });

//       frame = requestAnimationFrame(animate);
//     };

//     frame = requestAnimationFrame(animate);
//     return () => {
//       cancelAnimationFrame(frame);
//       observer.disconnect();
//     };
//   }, [paused, selected, reducedMotion]);

//   // Native dialog handles Escape and keyboard focus.
//   useEffect(() => {
//     if (selected && dialogRef.current && !dialogRef.current.open) {
//       dialogRef.current.showModal();
//     }
//   }, [selected]);

//   const closePreview = () => dialogRef.current?.close();

//   return (
//     <section className="salon-gallery" aria-label="Deluxe Salon gallery">
//       <div className="gallery-stage" ref={stageRef}>
//         <div className="gallery-orbit" aria-hidden="true" />

//         {/* Center heading */}
//         <div className="gallery-content">
//           <p className="gallery-eyebrow">The Deluxe Salon Experience</p>
//           <Heading className="gallery-heading">
//             Discover Your
//             <span className="gallery-word" key={wordIndex}>{words[wordIndex]}</span>
//           </Heading>
//           <p className="gallery-description">
//             From fresh haircuts to beautiful makeovers, find a little inspiration for your next salon visit.
//           </p>
//           <Link to="/booking" className="gallery-book">Book Appointment <span aria-hidden="true">↗</span></Link>
//         </div>

//         {/* Rotating images */}
//         {gallery.map((item, index) => (
//           <div
//             className="gallery-card"
//             key={item.id}
//             ref={(element) => { cardsRef.current[index] = element; }}
//           >
//             <button
//               type="button"
//               className={`gallery-photo ${index % 3 === 0 ? "gallery-landscape" : ""}`}
//               aria-label={`View ${item.title}`}
//               onMouseEnter={() => { hoverRef.current = true; }}
//               onMouseLeave={() => { hoverRef.current = false; }}
//               onFocus={(event) => { focusRef.current = event.currentTarget.matches(":focus-visible"); }}
//               onBlur={() => { focusRef.current = false; }}
//               onClick={() => setSelected(item)}
//             >
//               {item.image ? (
//                 <img src={item.image} alt={item.title} draggable="false" decoding="async" />
//               ) : (
//                 <span className="gallery-placeholder">{item.title}</span>
//               )}
//               <span className="gallery-label" aria-hidden="true">{item.title}</span>
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Animation control */}
//       {/* <div className="gallery-controls">
//         <span>Explore our work</span>
//         {!reducedMotion && (
//           <button type="button" onClick={() => setPaused((value) => !value)}>
//             {paused ? "▶ Play gallery" : "Ⅱ Pause gallery"}
//           </button>
//         )}
//       </div> */}

//       {/* Full image preview */}
//       <dialog
//         className="gallery-dialog"
//         ref={dialogRef}
//         onClose={() => { setSelected(null); hoverRef.current = false; }}
//         onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
//         aria-label={selected?.title || "Gallery image preview"}
//       >
//         {selected && (
//           <div className="gallery-preview">
//             <button type="button" className="gallery-close" onClick={closePreview} aria-label="Close preview">×</button>
//             {selected.image ? (
//               <img src={selected.image} alt={selected.title} />
//             ) : (
//               <p className="gallery-placeholder gallery-preview-placeholder">Add a Cloudinary image for {selected.title}</p>
//             )}
//             <h2>{selected.title}</h2>
//           </div>
//         )}
//       </dialog>
//     </section>
//   );
// }



import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Add your own Cloudinary URLs in the frontend .env file.
const gallery = [
  { id: 1, title: "Men's Haircut", image: import.meta.env.VITE_GALLERY_IMAGE_1, category: "Hair" },
  { id: 2, title: "Bridal Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_2, category: "Makeup" },
  { id: 3, title: "Hair Colour", image: import.meta.env.VITE_GALLERY_IMAGE_3, category: "Hair" },
  { id: 4, title: "Beard Styling", image: import.meta.env.VITE_GALLERY_IMAGE_4, category: "Grooming" },
  { id: 5, title: "Nail Art", image: import.meta.env.VITE_GALLERY_IMAGE_5, category: "Nails" },
  { id: 6, title: "Hair Styling", image: import.meta.env.VITE_GALLERY_IMAGE_6, category: "Hair" },
  { id: 7, title: "Skin Care", image: import.meta.env.VITE_GALLERY_IMAGE_7, category: "Skin" },
  { id: 8, title: "Party Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_8, category: "Makeup" },
  { id: 9, title: "Hair Spa", image: import.meta.env.VITE_GALLERY_IMAGE_9, category: "Hair" },
  { id: 10, title: "Women's Haircut", image: import.meta.env.VITE_GALLERY_IMAGE_10, category: "Hair" },
  { id: 11, title: "Men's Grooming", image: import.meta.env.VITE_GALLERY_IMAGE_11, category: "Grooming" },
  { id: 12, title: "Beauty & Wellness", image: import.meta.env.VITE_GALLERY_IMAGE_12, category: "Skin" },
  { id: 13, title: "Hair Highlights", image: import.meta.env.VITE_GALLERY_IMAGE_13, category: "Hair" },
  { id: 14, title: "Classic Makeup", image: import.meta.env.VITE_GALLERY_IMAGE_14, category: "Makeup" },
];

const categories = ["All", "Hair", "Makeup", "Skin", "Nails", "Grooming"];

const words = ["Signature Style", "Perfect Hair", "Natural Beauty", "Bridal Glow"];

export default function Gallery({ asHero = false }) {
  const Heading = asHero ? "h1" : "h2";
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const dialogRef = useRef(null);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const angleRef = useRef(0);
  const wordTimeRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState("All");
  const pageRef = useRef(null);

  const photos = category === "All"
    ? gallery
    : gallery.filter((item) => item.category === category);

  // Animate the new sections when they enter the screen.
  useEffect(() => {
    if (reducedMotion || !pageRef.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("gallery-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    pageRef.current.querySelectorAll(".gallery-reveal, .gallery-grid").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [reducedMotion, category]);

  // Respect the user's device animation preference.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Move each image around an ellipse and simulate depth.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let frame;
    let previousTime = 0;

    const observer = new ResizeObserver(() => {
      width = stage.clientWidth;
      height = stage.clientHeight;
    });
    observer.observe(stage);

    const animate = (time) => {
      const delta = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;

      if (!selected && !reducedMotion && !hoverRef.current && !focusRef.current) {
        angleRef.current = (angleRef.current + delta * Math.PI * 2 / 42000) % (Math.PI * 2);
        wordTimeRef.current += delta;
        if (wordTimeRef.current >= 3000) {
          wordTimeRef.current %= 3000;
          setWordIndex((index) => (index + 1) % words.length);
        }
      }

      const mobile = width < 640;
      const radiusX = width * (mobile ? 0.39 : 0.41);
      const radiusY = height * (mobile ? 0.36 : 0.32);

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const angle = angleRef.current + index * Math.PI * 2 / gallery.length;
        const depth = (Math.sin(angle) + 1) / 2;
        const x = Math.cos(angle) * radiusX;
        const y = Math.sin(angle) * radiusY;
        const scale = 0.43 + depth * 0.57;
        const opacity = reducedMotion ? 0.85 : 0.24 + depth * 0.76;

        card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.zIndex = Math.round(depth * 100) + 1;
      });

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [selected, reducedMotion]);

  // Native dialog handles Escape and keyboard focus.
  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selected]);

  const closePreview = () => dialogRef.current?.close();

  return (
    <div ref={pageRef} className="deluxe-gallery-page">
      <style>{galleryStyles}</style>

      {/* Section 1 - Original rotating gallery */}
      <section className="salon-gallery" aria-label="Deluxe Salon gallery">
        <div className="gallery-stage" ref={stageRef}>
          <div className="gallery-orbit" aria-hidden="true" />

          {/* Center heading */}
          <div className="gallery-content">
            <p className="gallery-eyebrow">The Deluxe Salon Experience</p>
            <Heading className="gallery-heading">
              Discover Your
              <span className="gallery-word" key={wordIndex}>{words[wordIndex]}</span>
            </Heading>
            <p className="gallery-description">
              From fresh haircuts to beautiful makeovers, find a little inspiration for your next salon visit.
            </p>
          </div>

          {/* Rotating images */}
          {gallery.map((item, index) => (
            <div
              className="gallery-card"
              key={item.id}
              ref={(element) => { cardsRef.current[index] = element; }}
            >
              <button
                type="button"
                className={`gallery-photo ${index % 3 === 0 ? "gallery-landscape" : ""}`}
                aria-label={`View ${item.title}`}
                onMouseEnter={() => { hoverRef.current = true; }}
                onMouseLeave={() => { hoverRef.current = false; }}
                onFocus={(event) => { focusRef.current = event.currentTarget.matches(":focus-visible"); }}
                onBlur={() => { focusRef.current = false; }}
                onClick={() => setSelected(item)}
              >
                {item.image ? (
                  <img src={item.image} alt={item.title} draggable="false" decoding="async" />
                ) : (
                  <span className="gallery-placeholder">{item.title}</span>
                )}
                <span className="gallery-label" aria-hidden="true">{item.title}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Full image preview */}
        <dialog
          className="gallery-dialog"
          ref={dialogRef}
          onClose={() => { setSelected(null); hoverRef.current = false; }}
          onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
          aria-label={selected?.title || "Gallery image preview"}
        >
          {selected && (
            <div className="gallery-preview">
              <button type="button" className="gallery-close" onClick={closePreview} aria-label="Close preview">×</button>
              {selected.image ? (
                <img src={selected.image} alt={selected.title} />
              ) : (
                <p className="gallery-placeholder gallery-preview-placeholder">Add a Cloudinary image for {selected.title}</p>
              )}
              <h2>{selected.title}</h2>
            </div>
          )}
        </dialog>
      </section>

      {/* Section 2 - Photo gallery */}
      <section className="bg-[#f8f5ef] px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="gallery-reveal mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#89662f]">
              A closer look
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#151515] md:text-5xl">
              Explore Our Gallery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
              Looking for a new haircut, a fresh colour or a look for a special day?
              Find a little inspiration here.
            </p>
          </div>

          <div className="my-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={`cursor-pointer rounded-sm border px-4 py-2.5 text-sm transition-colors ${
                  category === name
                    ? "border-[#151515] bg-[#151515] text-white"
                    : "border-[#c9a96e]/50 text-[#151515] hover:bg-[#c9a96e]/20"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div key={category} className="gallery-grid grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {photos.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`View ${item.title}`}
                style={{ animationDelay: `${Math.min(index, 8) * 65}ms` }}
                className="gallery-grid-photo group relative aspect-4/5 cursor-pointer overflow-hidden rounded-md bg-[#d5c3a9] text-left"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <span className="gallery-placeholder">{item.title}</span>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent p-3 pt-10 text-white sm:p-5 sm:pt-12">
                  <p className="text-[10px] uppercase tracking-widest text-[#e4c990]">{item.category}</p>
                  <h3 className="mt-1 font-serif text-base sm:text-xl">{item.title}</h3>
                </div>
                <span aria-hidden="true" className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-lg text-[#151515] transition-transform group-hover:scale-110">
                  ↗
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 - Salon highlights */}
      <section className="bg-white px-5 py-14 md:px-8 md:py-20">
        <div className="gallery-reveal mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="grid grid-cols-2 items-center gap-3 sm:gap-5">
            {[gallery[5], gallery[1]].map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.title}`}
                onClick={() => setSelected(item)}
                className={`group aspect-3/4 cursor-pointer overflow-hidden rounded-md bg-[#d5c3a9] ${index === 1 ? "mt-10" : ""}`}
              >
                {item.image ? (
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  <span className="gallery-placeholder">{item.title}</span>
                )}
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#89662f]">Made for you</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-[#151515] md:text-5xl">
              A Look You'll <span className="italic text-[#a17d42]">Love</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 md:text-base">
              Whether you want a small change or a completely new look, we're here to help you find a style that feels like you.
            </p>
            <div className="mt-6 space-y-4">
              {["Haircuts and styling for every occasion", "Makeup for weddings and special days", "Skin care, nail art and personal grooming"].map((text) => (
                <p key={text} className="flex items-center gap-3 text-sm text-[#151515]">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f8f5ef] text-[#89662f]">✓</span>
                  {text}
                </p>
              ))}
            </div>
            <Link to="/experts" className="mt-7 inline-flex items-center gap-3 rounded-sm bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c9a96e] hover:text-[#151515]">
              Meet Our Experts <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4 - Booking */}
      <section className="bg-[#f8f5ef] px-5 py-14 text-white md:px-8 md:py-20">
        <div className="gallery-reveal mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 border border-[#c9a96e]/40 p-6 text-center sm:p-10 lg:flex-row lg:text-left">
          <div>
            <p className="text-xs uppercase tracking-[3px] text-[#c9a96e]">Your next salon visit</p>
            <h2 className="mt-3 text-black font-serif text-3xl md:text-5xl">Ready for a Fresh Look?</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-black md:text-base">
              Pick your favourite look and book a visit. We'll take care of the rest.
            </p>
          </div>
          <Link to="/booking" className="gallery-cta inline-flex shrink-0 items-center gap-3 rounded-sm bg-[#c9a96e] px-7 py-4 text-sm font-semibold text-[#151515] transition-colors hover:bg-white">
            Book an Appointment <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

// All gallery CSS is kept in this file.
const galleryStyles = `
.salon-gallery {
  --gallery-gold: #c9a96e;
  --gallery-black: #151515;
  position: relative;
  width: 100%;
  overflow: hidden;
  background: radial-gradient(ellipse at center, #fff 0%, #f8f5ef 58%, #ede7dc 100%);
  color: var(--gallery-black);
  padding: 12px 0 22px;
}

.gallery-stage {
  position: relative;
  isolation: isolate;
  width: min(100%, 1440px);
  height: clamp(550px, 51vw, 740px);
  margin: 0 auto;
}

.gallery-orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 82%;
  height: 64%;
  transform: translate(-50%, -50%);
  border: 1px dashed #c9a96e35;
  border-radius: 50%;
  pointer-events: none;
}

.gallery-content {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 110;
  transform: translate(-50%, -50%);
  width: min(58%, 720px);
  text-align: center;
  pointer-events: none;
}

.gallery-eyebrow {
  color: #89662f;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: 600;
}

.gallery-content .gallery-heading {
  margin: 15px 0 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(38px, 5vw, 78px);
  line-height: 1.08;
  font-weight: 400;
  letter-spacing: -0.04em;
}

.gallery-word {
  display: block;
  color: #a17d42;
  font-style: italic;
  animation: gallery-word-in 650ms cubic-bezier(.2,.7,.2,1) both;
}

@keyframes gallery-word-in {
  from { opacity: 0; transform: translateY(12px); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.gallery-description {
  max-width: 430px;
  margin: 17px auto 0;
  font-size: 14px;
  line-height: 1.65;
  color: #625b54;
}

.gallery-book {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 22px;
  padding: 13px 25px;
  background: var(--gallery-black);
  color: white;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 3px;
  pointer-events: auto;
  transition: background 250ms, color 250ms, transform 250ms;
}

.gallery-book:hover { background: var(--gallery-gold); color: var(--gallery-black); transform: translateY(-3px); }

.gallery-card {
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(100px, 11vw, 160px);
  opacity: 0;
  will-change: transform, opacity;
  pointer-events: none;
}

.gallery-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid #ffffff80;
  border-radius: 8px;
  padding: 0;
  background: #d5c3a9;
  box-shadow: 0 12px 26px #241c1726;
  cursor: pointer;
  pointer-events: auto;
  transition: transform 300ms, box-shadow 300ms;
}

.gallery-photo.gallery-landscape { aspect-ratio: 4 / 3; }
.gallery-photo img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 500ms; }
.gallery-card:hover, .gallery-card:focus-within { z-index: 120 !important; opacity: 1 !important; }
.gallery-photo:hover, .gallery-photo:focus-visible { transform: scale(1.08); box-shadow: 0 16px 35px #241c1740; }
.gallery-photo:hover img { transform: scale(1.07); }
.gallery-photo:focus-visible, .gallery-book:focus-visible, .gallery-controls button:focus-visible, .gallery-close:focus-visible { outline: 2px solid #89662f; outline-offset: 4px; }

.gallery-label {
  position: absolute;
  inset: auto 0 0;
  padding: 24px 7px 9px;
  color: white;
  font-size: 11px;
  text-align: left;
  background: linear-gradient(transparent, #000b);
  opacity: 0;
  transition: opacity 250ms;
}
.gallery-photo:hover .gallery-label, .gallery-photo:focus-visible .gallery-label { opacity: 1; }

.gallery-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 10px;
  color: #fff;
  background: linear-gradient(140deg, #44382d, #aa8b5d);
  font-family: Georgia, serif;
  font-size: 14px;
  text-align: center;
}

.gallery-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  padding: 0 16px;
  color: #766b5c;
  font-size: 12px;
}
.gallery-controls button { border: 1px solid #c9a96e80; border-radius: 20px; background: transparent; color: #55442b; padding: 7px 13px; cursor: pointer; }
.gallery-controls button:hover { background: #c9a96e22; }

.gallery-dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 0;
  width: min(90vw, 740px);
  max-height: 90dvh;
  overflow: auto;
  border: 1px solid #c9a96e60;
  border-radius: 10px;
  background: #151515;
  color: white;
}
.gallery-dialog[open] { animation: gallery-word-in 300ms ease both; }
.gallery-dialog::backdrop { background: #000c; backdrop-filter: blur(5px); }
.gallery-preview { position: relative; padding: 12px; }
.gallery-preview img { display: block; width: 100%; max-height: 72dvh; object-fit: contain; border-radius: 5px; }
.gallery-preview h2 { font-family: Georgia, serif; font-size: 22px; padding: 14px 4px 5px; }
.gallery-preview-placeholder { min-height: 240px; }
.gallery-close { position: absolute; top: 19px; right: 19px; width: 38px; height: 38px; border: 0; border-radius: 50%; color: white; background: #151515d9; font-size: 28px; line-height: 1; cursor: pointer; z-index: 1; }

@media (max-width: 639px) {
  .gallery-stage { height: 560px; }
  .gallery-orbit { width: 78%; height: 72%; }
  .gallery-content { width: 68%; }
  .gallery-content .gallery-heading { font-size: clamp(29px, 8vw, 46px); }
  .gallery-eyebrow { font-size: 9px; letter-spacing: 1.6px; }
  .gallery-description { font-size: 12px; margin-top: 12px; }
  .gallery-book { font-size: 11px; padding: 11px 15px; margin-top: 16px; }
  .gallery-card { width: clamp(64px, 19vw, 100px); }
  .gallery-photo { border-radius: 5px; }
  .gallery-placeholder { font-size: 10px; }
  .gallery-label { font-size: 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-word, .gallery-dialog[open] { animation: none; }
  .gallery-photo, .gallery-photo img, .gallery-book, .gallery-label { transition: none; }
}

/* Animations for the new sections */
.deluxe-gallery-page .gallery-grid.gallery-visible .gallery-grid-photo {
  animation: gallery-fade-up 550ms ease both;
}

.deluxe-gallery-page .gallery-reveal.gallery-visible {
  animation: gallery-fade-up 750ms ease both;
}

@keyframes gallery-fade-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.deluxe-gallery-page .gallery-cta span {
  transition: transform 250ms ease;
}

.deluxe-gallery-page .gallery-cta:hover span {
  transform: translate(3px, -3px);
}

@media (prefers-reduced-motion: reduce) {
  .deluxe-gallery-page .gallery-grid.gallery-visible .gallery-grid-photo,
  .deluxe-gallery-page .gallery-reveal.gallery-visible {
    animation: none;
  }
  .deluxe-gallery-page > section:not(.salon-gallery) * {
    transition: none !important;
  }
}
`;

