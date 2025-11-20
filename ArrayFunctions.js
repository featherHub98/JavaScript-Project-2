function MaxMin(arr){
    let max = arr[0];
    let min =arr[0];
    for (let i=1; i<arr.length;i++){
        if (arr[i] > max){
            max = arr[i]
        }
       else if (arr[i] < min) {
         min = arr[i]
       }
    }
    return (`the max value is = ${max} and the minimum value is = ${min}`)
}
console.log(MaxMin([3,3,5,4,8,2]))
function Sum(arr){
    s = 0
    for (  num of arr){
        s = s + num
    }
    return s
}
console.log(Sum([3,3,5,4,8,2]))

function filterer(arr) {
   return arr.filter(number => number % 2 === 0);
}
console.log(filterer([3,3,5,4,8,2]))
