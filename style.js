// Task 1: Username Formatter

const user = "  Hariprakash  ";
const res1 = user.trim().toUpperCase().replace(" ", "_");
console.log(res1);


// Task 2: Email Validator

const mail = "test@gmail.com";
const isOk = mail.includes("@") && mail.endsWith(".com");
console.log(isOk ? "Valid Email" : "Invalid Email");


// Task 3: Word Counter

const str3 = "javascript is very powerful language";
const count3 = str3.split(" ").length;
console.log(count3);


// Task 4: Replace Second Word Only

const str4 = "python python developer";
const arr4 = str4.split(" ");
arr4[1] = "javascript"; 
console.log(arr4.join(" "));


// Task 5: Password Strength Checker

const str5 = "Hariprakash@2000";
const hasUp = /[A-Z]/.test(str5);
const hasLow = /[a-z]/.test(str5);
const hasNum = /[0-9]/.test(str5);
console.log(str5.length >= 8 && hasUp && hasLow && hasNum ? "Strong" : "Weak");


// Task 6: Reverse a String

const str6 = "hello";
const res6 = str6.split("").reverse().join("");
console.log(res6);


// Task 7: Find Day of Birth (Box Input)

function getDay() {
    // Inga dhaan prompt box ippo varum
    const y = prompt("Enter Year (YYYY):", "2000");
    const m = prompt("Enter Month (1-12):", "2");
    const d = prompt("Enter Date (1-31):", "15");
    
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dob = new Date(y, m - 1, d);
    const msg = "You were born on " + days[dob.getDay()];
    
    const el = document.getElementById("out");
    if (el) { el.innerText = msg; }
    console.log(msg);
}
getDay();


// Task 8: Live Digital Clock

const timeNow = new Date().toLocaleTimeString();
console.log(timeNow);
setInterval(() => {
    const live = new Date().toLocaleTimeString();
}, 1000);


// Task 9: Date Difference Calculator

const d1 = new Date("2023-01-01");
const d2 = new Date("2023-01-10");
const diff = Math.abs(d2 - d1);
console.log(Math.ceil(diff / (1000 * 60 * 60 * 24)) + " days");


// Task 10: Character Frequency Counter

const str10 = "javascript";
const freq = {};
for (let s of str10) {
    freq[s] = (freq[s] || 0) + 1;
}
console.log(freq);
