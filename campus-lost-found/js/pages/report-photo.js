// Report page: choosing and removing a photo

let photoData = ""; // the chosen photo, saved as text

function choosePhoto() {
  const error = document.getElementById("image-error");
  const file = document.getElementById("item-image").files[0];
  error.textContent = "";
  if (!file) return;

  let problem = "";
  if (file.size > 10 * 1024 * 1024) problem = "Please choose an image smaller than 10 MB.";
  if (!file.type.startsWith("image/")) problem = "Please choose an image file.";
  if (problem) {
    removePhoto();
    error.textContent = problem;
    return;
  }

  // Make the photo 800px wide so it fits in localStorage
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 800 * image.height / image.width;
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);

    photoData = canvas.toDataURL("image/jpeg");
    document.getElementById("image-preview").src = photoData;
    document.getElementById("image-preview-wrap").hidden = false;
  };
  image.onerror = () => {
    error.textContent = "The image could not be read. Please try another file.";
  };
  image.src = URL.createObjectURL(file);
}

function removePhoto() {
  photoData = "";
  document.getElementById("item-image").value = "";
  document.getElementById("image-preview").src = "";
  document.getElementById("image-preview-wrap").hidden = true;
  document.getElementById("image-error").textContent = "";
}
