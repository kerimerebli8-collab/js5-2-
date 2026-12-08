let tarix = prompt("Tarixi YYYY.MM.DD formatında daxil edin:");

let hisseler = tarix.split(".");

let il = hisseler[0];
let ay = Number(hisseler[1]);
let gun = Number(hisseler[2]);

let aylar = [
    "yanvar", "fevral", "mart", "aprel",
    "may", "iyun", "iyul", "avqust",
    "sentyabr", "oktyabr", "noyabr", "dekabr"
];

console.log(`${gun} ${aylar[ay - 1]} ${il}-ci il`);