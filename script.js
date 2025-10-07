document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll(".carousel-image");
  const thumbnails = document.querySelectorAll(".preview-thumbnail");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;
  const totalImages = images.length;

  // Function to show specific image
  function showImage(index) {
    // Remove active class from all images and thumbnails
    images.forEach((img) => img.classList.remove("active"));
    thumbnails.forEach((thumb) => thumb.classList.remove("active"));

    // Add active class to current image and thumbnail
    images[index].classList.add("active");
    thumbnails[index].classList.add("active");

    currentIndex = index;
  }

  // Function to go to next image
  function nextImage() {
    const nextIndex = (currentIndex + 1) % totalImages;
    showImage(nextIndex);
  }

  // Function to go to previous image
  function prevImage() {
    const prevIndex = (currentIndex - 1 + totalImages) % totalImages;
    showImage(prevIndex);
  }

  // Event listeners for navigation buttons
  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);

  // Event listeners for thumbnail preview
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
      showImage(index);
    });
  });

  // Keyboard navigation
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      prevImage();
    } else if (event.key === "ArrowRight") {
      nextImage();
    }
  });

  // Initialize with first image
  showImage(0);
});
