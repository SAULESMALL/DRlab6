// Define an array of ages
const ages = [25, 31, 42, 77];

// Use .map to create a new array where:
// - If the element is greater than 70, multiply it by 2
let myArray = ages.map(
    (element) => {
        if (element > 70) {
            console.log(element * 2);// returns doubled value if > 70
        } else {
            console.log(element);// returns the original value
        }
    });
// Expected output: [25, 31, 42, 154]