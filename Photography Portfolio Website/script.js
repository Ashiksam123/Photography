const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1493244040629-496f6d136cc3",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e"
];

const gallery = document.getElementById("gallery");
const modalImg = document.getElementById("modalImg");

// Render Gallery
images.forEach(img => {
  const div = document.createElement("div");
  div.className = "masonry-item";

  div.innerHTML = `<img src="${img}" alt="photo">`;

  div.onclick = () => openModal(img);

  gallery.appendChild(div);
});

// Modal Preview
function openModal(src) {
  modalImg.src = src;
  new bootstrap.Modal(document.getElementById("imageModal")).show();
}
