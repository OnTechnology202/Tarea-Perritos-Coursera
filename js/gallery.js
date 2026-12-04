/*Name this external file gallery.js*/

function upDate(previewPic){
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  // 1) Cambiar la imagen de fondo del div con id="image" a la ruta (src) de previewPic
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";

  // 2) Cambiar el texto del div con id="image" al texto alt de previewPic
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo(){
  // 1) Restaurar la imagen de fondo del div con id="image" a la URL original vacía
  document.getElementById("image").style.backgroundImage = "url('')";

  // 2) Restaurar el texto del div con id="image" al texto original del HTML
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}