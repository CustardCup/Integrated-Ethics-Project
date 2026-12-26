// Dynamic Plotting

let data = {
  datasets: [{
    label: 'Scatter Dataset',
    data: [],
    backgroundColor: []
  }],
};

// 

const animalHeight = document.getElementById("animalHeight");
const animalWidth = document.getElementById("animalWidth");
const animalEarLength = document.getElementById("animalEarLength");
const animalHeadWidth = document.getElementById("animalHeadWidth");



const classPick = document.getElementById("classPick");
const addPointBtn = document.getElementById("addPointBtn");
const colorMap = new Map([["dog", "red"], ["cat", "blue"], ["rabbit", "green"]]);

function btnPressed(event) {
  event.preventDefault();
  
  const hwRatio = Number(animalHeight.value)/Number(animalWidth.value);
  const ehRatio = Number(animalEarLength.value)/Number(animalHeadWidth.value);

  const xPoint = hwRatio;
  const yPoint = ehRatio;
  const selectedClass = classPick.value;
  const newPoint = {x: xPoint, y: yPoint};
  data.datasets[0].data.push(newPoint);
  data.datasets[0].backgroundColor.push(colorMap.get(selectedClass));
  
  hwRatio.value = 0;
  ehRatio.value = 0;
  classPick.value = "";

  myChart.update()
}

addPointBtn.addEventListener('click', btnPressed);



const myChart = new Chart('myChart', {
  type: 'scatter',
  data: data,
  options: {
    responsive: true,
    scales: {
      x: { 
        type: 'linear',
        position: 'bottom',
        min: 0,
        max: 5,
        beginAtZero: true
         },
      y: {
        type: 'linear',
        min: 0,
        max: 5,
        beginAtZero: true
        }
      }
    }
  });

// Images
const pictureHeading = document.getElementById("picture-section");

const startBtn = document.createElement("Button");
startBtn.textContent = "Get Picture";

const img = document.getElementById("pic");
img.style.width="500px";

pictureHeading.appendChild(img);
pictureHeading.appendChild(startBtn);

let i=1;
const numPics = 9;
function getNewImage() {
    if (i==numPics+1) {return}
    img.src = "./images/img" + i + ".jpg";
    i++;
}

startBtn.addEventListener("click", getNewImage);

// Ruler from ChatGPT

(function createScreenRuler() {
  // 1. Create the ruler canvas
  const ruler = document.createElement('canvas');
  const width = 500;
  const height = 60;
  const dpr = window.devicePixelRatio || 1;

  // Scale canvas for sharp Retina/HiDPI rendering
  ruler.width = width * dpr;
  ruler.height = height * dpr;
  Object.assign(ruler.style, {
    position: 'fixed',
    top: '100px',
    left: '100px',
    width: `${width}px`,
    height: `${height}px`,
    backgroundColor: 'rgba(255, 223, 89, 0.4)',
    border: '1px solid #b59410',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
    cursor: 'grab',
    zIndex: '999999',
    touchAction: 'none', // Prevents scrolling while dragging on touch devices
    userSelect: 'none'
  });

  // 2. Draw tick marks and pixel labels
  const ctx = ruler.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.strokeStyle = '#222';
  ctx.fillStyle = '#222';
  ctx.font = '11px monospace';
  ctx.textBaseline = 'top';

  for (let x = 0; x <= width; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 0);

    if (x % 50 === 0) {
      ctx.lineTo(x, 24);
      if (x > 0 && x < width) ctx.fillText(`${x}`, x + 3, 26);
    } else if (x % 10 === 0) {
      ctx.lineTo(x, 16);
    } else {
      ctx.lineTo(x, 9);
    }
    ctx.stroke();
  }

  document.body.appendChild(ruler);

  // 3. Make the ruler draggable via Pointer Events
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  ruler.addEventListener('pointerdown', (e) => {
    isDragging = true;
    const rect = ruler.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    ruler.setPointerCapture(e.pointerId);
    ruler.style.cursor = 'grabbing';
  });

  ruler.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    ruler.style.left = `${e.clientX - offsetX}px`;
    ruler.style.top = `${e.clientY - offsetY}px`;
  });

  const stopDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    ruler.releasePointerCapture(e.pointerId);
    ruler.style.cursor = 'grab';
  };

  ruler.addEventListener('pointerup', stopDrag);
  ruler.addEventListener('pointercancel', stopDrag);
})();

(function createScreenRuler() {
  // 1. Create the ruler canvas
  const ruler = document.createElement('canvas');
  const width = 60;
  const height = 500;
  const dpr = window.devicePixelRatio || 1;

  // Scale canvas for sharp Retina/HiDPI rendering
  ruler.width = width * dpr;
  ruler.height = height * dpr;
  Object.assign(ruler.style, {
    position: 'fixed',
    top: '100px',
    left: '100px',
    width: `${width}px`,
    height: `${height}px`,
    backgroundColor: 'rgba(255, 223, 89, 0.4)',
    border: '1px solid #b59410',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
    cursor: 'grab',
    zIndex: '999999',
    touchAction: 'none', // Prevents scrolling while dragging on touch devices
    userSelect: 'none'
  });

  // 2. Draw tick marks and pixel labels
  const ctx = ruler.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.strokeStyle = '#222';
  ctx.fillStyle = '#222';
  ctx.font = '11px monospace';
  ctx.textBaseline = 'top';

  for (let x = 0; x <= height; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 0);

    if (x % 50 === 0) {
      ctx.lineTo(x, 24);
      if (x > 0 && x < height) ctx.fillText(`${x}`, x + 3, 26);
    } else if (x % 10 === 0) {
      ctx.lineTo(x, 16);
    } else {
      ctx.lineTo(x, 9);
    }
    ctx.stroke();
  }

  document.body.appendChild(ruler);

  // 3. Make the ruler draggable via Pointer Events
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  ruler.addEventListener('pointerdown', (e) => {
    isDragging = true;
    const rect = ruler.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    ruler.setPointerCapture(e.pointerId);
    ruler.style.cursor = 'grabbing';
  });

  ruler.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    ruler.style.left = `${e.clientX - offsetX}px`;
    ruler.style.top = `${e.clientY - offsetY}px`;
  });

  const stopDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    ruler.releasePointerCapture(e.pointerId);
    ruler.style.cursor = 'grab';
  };

  ruler.addEventListener('pointerup', stopDrag);
  ruler.addEventListener('pointercancel', stopDrag);
})();
