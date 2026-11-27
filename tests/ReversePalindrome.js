
let num = 1213;
let original = num;
let reverse = 0;

while (num > 0) {
    let digit = num % 10;
    reverse = reverse * 10 + digit;
    num = (num - digit) / 10;
}

console.log("Reverse number:", reverse);

if (original === reverse) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}

