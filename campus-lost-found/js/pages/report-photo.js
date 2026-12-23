// Report page: choosing and removing a photo

let photoData = ""; // the chosen photo, saved as text

function choosePhoto() {
  const error = document.getElementById("image-error");
  const file = document.getElementById("item-image").files[0];
  error.textContent = "";
  if (!file) return;

  let problem = "";
  if (file.size > 1024 * 1024) problem = "Please choose an image smaller than 1 MB.";
  if (!file.type.startsWith("image/")) problem = "Please choose an image file.";
  if (problem) {
    removePhoto();
    error.textContent = problem;
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    photoData = reader.result;
    document.getElementById("image-preview").src = photoData;
    document.getElementById("image-preview-wrap").hidden = false;
  };
  reader.onerror = () => {
    error.textContent = "The image could not be read. Please try another file.";
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  photoData = "";
  document.getElementById("item-image").value = "";
  document.getElementById("image-preview").src = "";
  document.getElementById("image-preview-wrap").hidden = true;
  document.getElementById("image-error").textContent = "";
}
