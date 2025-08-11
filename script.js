console.log("script.js loaded");

const file = document.getElementById("file");
const cropBtn = document.getElementById("crop-btn");
const imageContainer = document.getElementById("image-container");
const imgSelectionBox = document.getElementById("img-selection-box");
const imgSelectionCenterMarker = document.getElementById(
  "img-selection-center-marker"
);
const imgSelectionTopMarker = document.getElementById(
  "img-selection-top-marker"
);
const imgSelectionRightMarker = document.getElementById(
  "img-selection-right-marker"
);
const imgSelectionBottomMarker = document.getElementById(
  "img-selection-bottom-marker"
);
const imgSelectionLeftMarker = document.getElementById(
  "img-selection-left-marker"
);

let imgMouseDownCoordinates = null;
let selectionAction = null;

const loadImage = () => {
  const reader = new FileReader();
  reader.readAsDataURL(file.files[0]);
  reader.onload = () => {
    const img = document.createElement("img");
    img.id = "raw-image";
    img.src = reader.result;
    img.draggable = false;
    imageContainer.appendChild(img);
  };
};

file.addEventListener("change", loadImage);

const handleImgMouseMove = (e) => {
  if (imgMouseDownCoordinates) {
    const dx = e.x - imgMouseDownCoordinates.x;
    const dy = e.y - imgMouseDownCoordinates.y;
    switch (selectionAction) {
      case "center":
        moveSelectionBox(e);
        break;
      case "top":
        resizeSelectionBoxTop(e);
        break;
      case "right":
        imgSelectionRightMarker.style.left = `${e.x}px`;
        break;
      case "bottom":
        imgSelectionBottomMarker.style.top = `${e.y}px`;
        break;
      case "left":
        imgSelectionLeftMarker.style.left = `${e.x}px`;
        break;
      default:
        drawSelectionBox(dx, dy);
        break;
    }
  }
};

const handleImgMouseDown = (e) => {
  const target = e.target;
  imgMouseDownCoordinates = { x: e.x, y: e.y };
  switch (target.id) {
    case "img-selection-center-marker":
      selectionAction = "center";
      break;
    case "img-selection-top-marker":
      selectionAction = "top";
      break;
    case "img-selection-right-marker":
      selectionAction = "right";
      break;
    case "img-selection-bottom-marker":
      selectionAction = "bottom";
      break;
    case "img-selection-left-marker":
      selectionAction = "left";
      break;
    default:
      selectionAction = null;
      break;
  }
};

const handleImgMouseUp = () => {
  console.log("Mouse up");
  imgMouseDownCoordinates = null;
  selectionAction = null;
};

const drawSelectionBox = (dx, dy) => {
  imgSelectionBox.style.display = "block";
  imgSelectionBox.style.left = `${
    dx > 0 ? imgMouseDownCoordinates.x : imgMouseDownCoordinates.x + dx
  }px`;
  imgSelectionBox.style.top = `${
    dy > 0 ? imgMouseDownCoordinates.y : imgMouseDownCoordinates.y + dy
  }px`;
  imgSelectionBox.style.width = `${Math.abs(dx)}px`;
  imgSelectionBox.style.height = `${Math.abs(dy)}px`;
};

const moveSelectionBox = (e) => {
  // must be contained inside the imageContainer
  if (
    e.x < imageContainer.offsetLeft + imgSelectionBox.offsetWidth / 2 ||
    e.y < imageContainer.offsetTop + imgSelectionBox.offsetHeight / 2 ||
    e.x >
      imageContainer.offsetLeft +
        imageContainer.offsetWidth -
        imgSelectionBox.offsetWidth / 2 ||
    e.y >
      imageContainer.offsetTop +
        imageContainer.offsetHeight -
        imgSelectionBox.offsetHeight / 2
  ) {
    return;
  }
  imgSelectionBox.style.left = `${e.x - imgSelectionBox.offsetWidth / 2}px`;
  imgSelectionBox.style.top = `${e.y - imgSelectionBox.offsetHeight / 2}px`;
};

const resizeSelectionBoxTop = (e) => {
  imgSelectionBox.style.top = `${e.y}px`;
  const dy = e.y - imgMouseDownCoordinates.y;
  console.log(`offsetHeight: ${imgSelectionBox.offsetHeight}, dy: ${dy}`);

  if (dy > 0) {
    imgSelectionBox.style.height = `${imgSelectionBox.offsetHeight - 1}px`;
  } else {
    imgSelectionBox.style.height = `${imgSelectionBox.offsetHeight + 1}px`;
  }
};

const cropImage = () => {
  if (imgSelectionBox.style.display === "block") {
    const canvas = document.createElement("canvas");
    canvas.width = imgSelectionBox.offsetWidth;
    canvas.height = imgSelectionBox.offsetHeight;
    const context = canvas.getContext("2d");
    context.drawImage(imageDiv.children[0], 0, 0);
    context.drawImage(canvas, 0, 0);
  }
  imgSelectionBox.style.display = "none";
  imgMouseDownCoordinates = null;
  document.body.appendChild(canvas);
};

imageContainer.addEventListener("mousemove", handleImgMouseMove);
imageContainer.addEventListener("mousedown", handleImgMouseDown);
imageContainer.addEventListener("mouseup", handleImgMouseUp);
cropBtn.addEventListener("click", cropImage);
