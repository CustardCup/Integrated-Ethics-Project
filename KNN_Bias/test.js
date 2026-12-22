const featureMatrix = [[1, 0], [0, 1], [-1, 0], [0,-1]];

for (let j=0; j<featureMatrix.length; j++){
    let distanceRow = [];
    for (let i=0; i<featureMatrix.length; i++){
        let distanceVector = [];
        for (let k=0; k<2; k++){
            distanceVector.push(featureMatrix[j][k]**2 - featureMatrix[i][k]**2); 
        }
        distanceRow.push(Math.hypot(...distanceVector));
        // console.log(distanceVector);
    }
    console.log(distanceRow);
}
