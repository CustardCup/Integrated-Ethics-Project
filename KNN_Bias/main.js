function getFormData(){
    const hwRatio = document.getElementById("hwRatio").value;
    const ehRatio = document.getElementById("ehRatio").value;
    const classPick = document.getElementById("classPick").value;
}

new Chart('myChart', {
  type: 'bar',
  data: {
    labels: ['1980', '1990', '2000', '2010', '2020'],
    datasets: [{
      data: [12, 15, 14, 16, 18]
    }]
  },
  options: {}
});

new Chart('myChart', {
  type: 'scatter',
  data: data,
  options: {
    scales: {
      x: {
        type: 'linear',
        position: 'bottom'
      }
    }
  }
});