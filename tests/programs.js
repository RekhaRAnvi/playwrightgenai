// let x=65;
// let y=77;
// let z=89;
// let q=99;

// total = x+y+z+q;
// avg= total/4

// console.log(avg);

// //WAP to find sum of even numbers in an array
// let arr = [2, 2, 20, 6, 30,40];
// let sum = 0;

// for (let i = 0; i < arr.length; i++)
//  {
//     if (arr[i] % 2 === 0) {
//         sum = sum + arr[i];
//     }
//  }

// console.log("Sum of even numbers:", sum);

//WAP to find smallest and largest num in an array
let arr = [0, 2, 20, 6, 30,40];
let smallest = arr[0];
let largest = arr[0];

for (let i = 0; i < arr.length; i++)
 {
    if (arr[i] < smallest) 
    {
        smallest = arr[i];
    }
    if (arr[i] > largest)
    {
        largest =arr[i];
    }
}
console.log("Smallest:", smallest);
console.log("Largest:", largest);