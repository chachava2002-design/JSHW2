1;

console.log("--- რიცხვები 5-დან 100-მდე ---");

for (let i = 5; i <= 100; i++) {
  console.log(i);
}

2;

const array1 = [1, 2, 4, -1, -3, 8, 7, 0, -5, 18, 12];
console.log("\n--- რიცხვები 0-დან 10-მდე (array1-დან) ---");

for (let i = 0; i < array1.length; i++) {
  const currentNumber = array1[i];

  if (currentNumber > 0 && currentNumber < 10) {
    console.log(currentNumber);
  }
}

3;

const array2 = [1, 2, 3, 4, 5];
let sum = 0;

console.log("\n--- მასივის რიცხვების ჯამი ---");

for (let i = 0; i < array2.length; i++) {
  sum = sum + array2[i];
}

console.log("მასივის ჯამია: " + sum);

4;

let numbers = [15, 25, 30, 40];

'let sum' = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

let elementCount = numbers.length;

let average = sum / elementCount;

console.log("მასივის ჯამი: " + sum); // 15 + 25 + 30 + 40 = 110
console.log("ელემენტების რაოდენობა: " + elementCount); // 4
console.log("საშუალო არითმეტიკული: " + average); // 110 / 4 = 27.5

5;

let user = {
  firstname: "giorgi",
  lastname: "smith",
  age: 25,
  studentstatus: "active",
};

let statusDot = user.studentstatus;

let statusBracket = user["studentstatus"];

console.log("ამოღებული სტატუსი (წერტილით): " + statusDot);
console.log("ამოღებული სტატუსი (ფრჩხილით): " + statusBracket);

6;
let array7 = [32, 14, null, "40", 50];
console.log("--- 5-ის ჯერადი რიცხვები ---");

for (let item of array7) {
  if (typeof item === "number" && item !== null) {
    if (item % 5 === 0) {
      console.log(item);
    }
  }
}

9. 
'let array7' = [32, 14, null, '40', 50];
console.log("--- 5-ის ჯერადი რიცხვები ---");

for (let item of array7) {
    
    if (typeof item === 'number' && item !== null) {
        if (item % 5 === 0) {
            console.log(item);
        }
    }
} // შედეგი: 50


10

let array8 = [ [2, 3, 5, 11], [1, 35, 11], [12, 36, 24] ];
console.log("\n--- 30-ზე მეტი რიცხვები ---");

for (let i = 0; i < array8.length; i++) {
    let innerArray = array8[i]; 
    
    for (let j = 0; j < innerArray.length; j++) {
        let number = innerArray[j]; 
        
        
        if (number > 30) {
            console.log(number);
        }
    }
}// შედეგები: 35, 36

            