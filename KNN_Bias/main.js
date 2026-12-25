// Dynamic Plotting

let data = {
  datasets: [{
    label: 'Scatter Dataset',
    data: [],
    backgroundColor: []
  }],
};

const hwRatio = document.getElementById("hwRatio");
const ehRatio = document.getElementById("ehRatio");
const classPick = document.getElementById("classPick");
const addPointBtn = document.getElementById("addPointBtn");
const colorMap = new Map([["dog", "red"], ["cat", "blue"], ["rabbit", "green"]]);

function btnPressed(event) {
  event.preventDefault();
  
  const xPoint = Number(hwRatio.value);
  const yPoint = Number(ehRatio.value);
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
const pictureHeading = document.getElementById("pictureHeading");

const startBtn = document.createElement("Button");
startBtn.textContent = "Get Picture";

const img = document.createElement("img");
img.style.width="300px";

pictureHeading.appendChild(startBtn);
pictureHeading.appendChild(img);

let i=1;
const numPics = 9;
function getNewImage() {
    if (i==numPics-1) {return}
    img.src = "./images/img" + i + ".jpg";
    i++;
}

startBtn.addEventListener("click", getNewImage);
