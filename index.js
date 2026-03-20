function min(arr){
    return Math.min(...arr)
}

function max(arr){
    return Math.max(...arr)
}

function removeDuplicate(arr){
    let out =  [...new Set(arr)];
    return out;
}

function reverse(arr){
    let out = [];
    let n = arr.length;
    for(let i = 0; i < n; i++){
        out.push(arr[n-i-1]);
    }
    return out;
}

function search(arr, ele){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] == ele) return i;
    }
    return -1;
}


function findPartitionIndex(arr, low, high){
    let i = low, j = high;
    let pivot = low;
    while(i < j){
        while( i <= high && arr[i] <=  arr[pivot]){
            i++;
        }
        while( j >= low && arr[j] > arr[pivot]){
            j--;
        }
        if(i < j){
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    let temp = arr[pivot];
    arr[pivot] = arr[j];
    arr[j] = temp;
    return j;
}

function quickSort(arr, low, high){

    if(low < high){
        let partitionIndex = findPartitionIndex(arr, low, high);
        
        quickSort(arr, low, partitionIndex-1);
        quickSort(arr, partitionIndex+1, high);
        
    }

}

function sort(arr){
    quickSort(arr, 0, arr.length-1);   
}


module.exports = {min, max, removeDuplicate, reverse, search, sort};