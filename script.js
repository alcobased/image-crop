
const file = document.getElementById("file");
const cropBtn = document.getElementById("crop-btn");
const imgContainer = document.getElementById("img-container");
const imgSelBox = document.getElementById("img-sel-box");
const imgSelCenterMarker = document.getElementById("img-sel-center-marker");
const imgSelTopMarker = document.getElementById("img-sel-top-marker");
const imgSelRightMarker = document.getElementById("img-sel-right-marker");
const imgSelBottomMarker = document.getElementById("img-sel-bottom-marker");
const imgSelLeftMarker = document.getElementById("img-sel-left-marker");

const imgState = {
  mouseDownCoordinates: null,
  selAction: null,
  selBoxDimmensions: {
    width: 0,
    height: 0,
  },
  selBoxPosition: {
    x: 0,
    y: 0,
  },
}

const loadImage = () => {
  const reader = new FileReader();
  reader.readAsDataURL(file.files[0]);
  reader.onload = () => {
    const img = document.createElement("img");
    img.id = "image";
    img.src = reader.result;
    img.draggable = false;
    imgContainer.appendChild(img);
  };
};

file.addEventListener("change", loadImage);



const handleImgMouseDown = (e) => {
  const target = e.target;
  imgState.mouseDownCoordinates = { x: e.offsetX, y: e.offsetY };
  switch (target.id) {
    case "img":
      imgState.selAction = "draw";
      break;
    case "img-sel-box":
      imgState.selAction = "draw";
      break;
    case "img-sel-center-marker":
      imgState.selAction = "move";
      break;
    case "img-sel-top-marker":
      imgState.selAction = "resize-top";
      break;
    case "img-sel-right-marker":
      imgState.selAction = "resize-right";
      break;
    case "img-sel-bottom-marker":
      imgState.selAction = "resize-bottom";
      break;
    case "img-sel-left-marker":
      imgState.selAction = "resize-left";
      break;
    default:
      imgState.selAction = null;
      imgState.mouseDownCoordinates = null;
      break;
  }
};


const handleImgMouseMove = (e) => {
  if (imgState.mouseDownCoordinates) {
    switch (imgState.selAction) {
      case "draw":
        drawSelBox(e);
        break;
      case "move":
        moveSelBox(e);
        break;
      case "resize-top":
        resizeSelBoxTop(e);
        break;
      case "resize-right":
        resizeSelBoxRight(e);
        break;
      case "resize-bottom":
        resizeSelBoxBottom(e);
        break;
      case "resize-left":
        resizeSelBoxLeft(e);
        break;
      default:
        console.log("handleImgMouseMove default case, should never happen");
        break;
    }
  }
};

const handleImgMouseUp = (e) => {
  imgState.mouseDownCoordinates = null;
  imgState.selAction = null;
  imgState.selBoxDimmensions = {
    width: imgSelBox.offsetWidth,
    height: imgSelBox.offsetHeight,
  };
  imgState.selBoxPosition = {
    x: imgSelBox.offsetLeft,
    y: imgSelBox.offsetTop,
  };
  console.log("handleImgMouseUp", imgState);
  
}

const drawSelBox = (e) => {
  console.log(e.target);
  
  const mouseDownCoordinates = imgState.mouseDownCoordinates;
  const dx = e.offsetX - mouseDownCoordinates.x;
  const dy = e.offsetY - mouseDownCoordinates.y;
  imgSelBox.style.display = "block";
  imgSelBox.style.width = `${Math.abs(dx)}px`;
  imgSelBox.style.height = `${Math.abs(dy)}px`;
  imgSelBox.style.left = `${Math.min(mouseDownCoordinates.x, e.offsetX)}px`;
  imgSelBox.style.top = `${Math.min(mouseDownCoordinates.y, e.offsetY)}px`;

};

const moveSelBox = (e) => {
  const minLeft = img.offsetLeft;
  const minTop = img.offsetTop;
  const maxLeft = img.offsetLeft + img.offsetWidth - imgSelBox.offsetWidth
  const maxTop = img.offsetTop + img.offsetHeight - imgSelBox.offsetHeight
  const eventLeft = e.x - imgSelBox.offsetWidth / 2;
  const eventTop = e.y - imgSelBox.offsetHeight / 2;

  imgSelBox.style.left = `${Math.max(minLeft, Math.min(maxLeft, eventLeft))}px`;
  imgSelBox.style.top = `${Math.max(minTop, Math.min(maxTop, eventTop))}px`;
};

const resizeSelBoxTop = (e) => {
  imgSelBox.style.top = `${imgState.selBoxPosition.y + e.y - imgState.mouseDownCoordinates.y}px`;
  imgSelBox.style.height = `${imgState.selBoxDimmensions.height + imgState.mouseDownCoordinates.y - e.y}px`;
};

const resizeSelBoxRight = (e) => {
  imgSelBox.style.width = `${imgState.selBoxDimmensions.width - imgState.mouseDownCoordinates.x + e.x}px`;
};

const resizeSelBoxBottom = (e) => {
  imgSelBox.style.height = `${imgState.selBoxDimmensions.height - imgState.mouseDownCoordinates.y + e.y}px`;
}

const resizeSelBoxLeft = (e) => {
  imgSelBox.style.left = `${imgState.selBoxPosition.x + e.x - imgState.mouseDownCoordinates.x}px`;
  imgSelBox.style.width = `${imgState.selBoxDimmensions.width + imgState.mouseDownCoordinates.x - e.x}px`;
}

const cropImage = () => {
  if (imgSelBox.style.display === "block") {
    const canvas = document.createElement("canvas");
    canvas.width = imgSelBox.offsetWidth;
    canvas.height = imgSelBox.offsetHeight;
    const context = canvas.getContext("2d");
    context.drawImage(imageDiv.children[0], 0, 0);
    context.drawImage(canvas, 0, 0);
  }
  imgSelBox.style.display = "none";
  mouseDownCoordinates = null;
  document.body.appendChild(canvas);
};

document.addEventListener("mousemove", handleImgMouseMove);
document.addEventListener("mousedown", handleImgMouseDown);
document.addEventListener("mouseup", handleImgMouseUp);
cropBtn.addEventListener("click", cropImage);

// debug image loader
const imagePath = "small.jpg"
const img = document.createElement("img");
img.id = "img";
img.src = imagePath;
img.draggable = false;
imgContainer.appendChild(img);