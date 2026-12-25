// Compute the distance Matrix

function getDistances(featureMatrix, testPoint){
    
    const numFeatures = featureMatrix[0].length-1;
    let distanceMatrix = [];

    for (let j=0; j<featureMatrix.length; j++){
            let distanceVector=[];
            for (let k=0; k<numFeatures; k++){
                distanceVector.push(featureMatrix[j][k] - testPoint[k]); 
            }
            distanceMatrix.push([Math.hypot(...distanceVector), featureMatrix[j][numFeatures]]);
    }
    return distanceMatrix;
}

// Classify according to nearest neighbors

function getClasses(featureMatrix){

    const numFeatures = featureMatrix[0].length-1;
    
    // This is super inefficient
    let classList = [];
    for (let i=0; i<featureMatrix.length; i++){
        if (!classList.includes(featureMatrix[i][numFeatures])) {
            classList.push([0, featureMatrix[i][numFeatures]]);
        }
    }
    return classList;
}

function voteOnNearestK(distanceMatrix, k, classList){
    const nearestK = distanceMatrix.sort((a, b) => a[0] - b[0]).slice(0,k);  
    for (let i=0; i<nearestK.length; i++){
        for (let j=0; j<classList.length; j++){
            if (nearestK[i][1]==classList[j][1]){
            classList[j][0]++;
            }
        }
    }
    classList.sort((a, b) => a[0] - b[0]);
    return classList[classList.length-1];
}


// Test
const featureMatrix = [
    [-4, -3, "A"],
    [-3, -4, "A"],
    [-4, -1, "A"],
    [-2, -3, "A"],

    [ 3,  3, "B"],
    [ 4,  2, "B"],
    [ 2,  4, "B"],

    [-1,  4, "C"],
    [ 0,  3, "C"],
    [ 1,  4, "C"]
];

const distances = getDistances(featureMatrix, [-1,-1]);
console.log(distances);
console.log(getClasses(featureMatrix));
console.log(voteOnNearestK(distances, 3, getClasses(featureMatrix)));
