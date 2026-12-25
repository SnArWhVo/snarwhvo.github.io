fetch("lightbox.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("lightbox").innerHTML = data;
    initLightbox();
  });
