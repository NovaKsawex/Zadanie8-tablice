document.addEventListener("DOMContentLoaded", function(event) {
    const element = document.querySelector('#kontener');
});

document.writeln("<p>");

// Zad 1
let tab1 = [7, 3, 1, 6, 9, 5, 4, 10, 2, 2];
document.writeln(`piąta komórka tab1: ${tab1[4]}<br>`);
tab1[6] = 12;

let tab2 = tab1.slice();

let tab3 = new Array();

for (let i = 0; i < tab1.length; i++) {
    tab3[i] = tab1[i] + tab2[i];
}

tab2 = tab2.reverse();
//document.writeln(`${tab1}<br>${tab2}<br>${tab3}`);


// Zad 2
document.writeln("<br>");
let tab4 = new Array();
for (let i = 0; i < 10; i++) {
    tab4[i] = parseFloat(prompt("Podaj liczbę"));
}

let min = Infinity;
let max = -Infinity;

let sum = 0;
let num3_count = 0;

for (let i = 0; i < tab4.length; i++) {
    if (tab4[i] > max) {
        max = tab4[i];
    }
    if (tab4[i] < min) {
        min = tab4[i];
    }
    if (tab4[i] == 3) {
        num3_count += 1;
    }

    sum += tab4[i];
}

let avg = sum/tab4.length;

document.writeln(`Wartość najmniejsza: ${min}<br>Wartość największa: ${max}<br>`);
document.writeln(`Średnia: ${avg}<br>`);
document.writeln(`Ilośc wystąpień liczby 3 w tablicy: ${num3_count}<br>`);

document.writeln(`${tab4}<br>`);
tab4 = tab4.sort((a, b) => a - b);
document.writeln(`${tab4}<br>`);

let median_index = tab4.length/2;
let median = 0;

if (tab4.length % 2 != 0) {
    median = tab4[Math.floor(median_index)];
} else {
    let a = tab4[median_index];
    let b = tab4[median_index + 1];

    median = (a + b) / 2;
}

let biggest_index = tab4.length - 1;
document.writeln(`${biggest_index}`);
let biggest = [tab4[biggest_index - 2], tab4[biggest_index - 1], tab4[biggest_index]];
let smallest = [tab4[0], tab4[1], tab4[2]];

document.writeln(`Mediana liczb: ${median}<br>`);

document.writeln(`3 największe: ${biggest}<br>`);
document.writeln(`3 najmniejsze: ${smallest}<br>`);

for (let i = 0; i < tab4.length; i++) {
    tab4[i] = Math.pow(tab4[i], 2);
}

let rowne_zero = 0;
let liczby_parzyste = 0;
let liczbe_nieparzyste = 0;

for (let i = 0; i < tab4.length; i++) {
    if (tab4[i] == 0) {
        rowne_zero += 1;
    } else if (tab4[i] % 2 == 0) {
        liczby_parzyste += 1;
    } else {
        liczbe_nieparzyste += 1;
    }
}

document.writeln(`Ilość liczb równych zero: ${rowne_zero}<br>`);
document.writeln(`Ilość liczb parzystych: ${liczby_parzyste}<br>`);
document.writeln(`Ilość liczb nieparzystych: ${liczbe_nieparzyste}<br>`);


let podzielne_by_3 = 0;

for (let i = 0; i < tab4.length; i++) {
    if (tab4[i] % 3 == 0) {
        podzielne_by_3 += 1;
    }
}

document.writeln(`Ilość liczb podzielnych przez 3: ${podzielne_by_3}`);

document.writeln("</p>");


// Zad 3
let tab5 = new Array();
for (let i = 0; i < 10; i++) {
    tab4[i] = prompt("Podaj literę");
}

let word = prompt("Podaj 10 literowy wyraz");
console.log(word);
for (let i = 0; i < 10; i++) {
    tab5[i] = word.charAt(i);
    console.log(word.charAt(i));
}

for (let i = 0; i < tab5.length; i++) {
    let charCode = tab5[i].charCodeAt(0);
    console.log(charCode);
    if (charCode > 64 && charCode < 91) {
        charCode += 32;
    } else if (charCode > 96 && charCode < 123) {
        charCode -= 32;
    }

    tab5[i] = String.fromCharCode([charCode]);
    console.log(tab5[i]);
}

for (let i = 0; i < tab5.length; i++) {
    let r = Math.round(Math.random() * 9);
    console.log(r);
    document.write(`${tab5[r]}`);
}
document.writeln("<br>");
document.writeln("<br>");

// Zad 4
let numbahs = new Array(100);
for (let i = 0; i < 100; i++) {
    numbahs[i] = Math.round(Math.random() * 200 - 100);
}

let number_to_find = parseInt(prompt("Podaj liczbę do znalezienia od -100 do 100"));
let existence = 0;
for (let i = 0; i < numbahs.length; i++) {
    if (numbahs[i] == number_to_find) {
        existence += 1;
    }
}
document.writeln(`Twoja liczba ${number_to_find} istnieje ${existence} razy<br>`);

document.writeln("Liczby nieparzyste:<br>");

for (let i = 0; i < numbahs.length; i++) {
    if (numbahs[i] != 0 && numbahs[i] % 2 == 1) {
        document.writeln(`${numbahs[i]}  `);
    }
}
document.writeln("<br>");

document.writeln("Liczby o nieparzystych indexach:");
for (let i = 1; i < numbahs.length; i+=2) {
    document.write(`${numbahs[i]}  `);
}

let c = 0;
let ct = new Array();

for (let i = 0; i < numbahs.length; i++) {
    let t = numbahs[i];
    if (t >= 5 && t <= 15) {
        c += 1;
        ct.push(t);
    }
}

document.writeln(`Liczba liczb w przedziale 5-15: ${c}<br>`);
document.writeln(`Liczby w przedziale 5-15:<br>`);

for (let i = 0; i < ct.length; i ++) {
    document.write(`${ct[i]}  `);
}
document.writeln(`<br>`);

let number_nearest = parseInt(prompt("Podaj liczbę do znalezienia najbliższej"));
let match = -Infinity;

for (let i = 0; i < numbahs.length; i++) {
    let num = numbahs[i];
    let val = Math.abs(number_nearest - num);

    if (val < Math.abs(number_nearest - match)) {
        match = num;
    }
}

document.writeln(`Najbliższa liczba do ${number_nearest} to: ${match}<br>`);

let smallest_index = 0;

for (let i = 1; i < numbahs.length; i++) {
    if (numbahs[i] < numbahs[smallest_index]) {
        smallest_index = i;
    }
}

document.writeln(`Najmniejsza liczba: ${numbahs[smallest_index]}<br>`);
if (smallest_index > 0) {
    document.writeln(`Najmniejsza liczba (index - 1): ${numbahs[smallest_index - 1]}<br>`);
} else {
    document.writeln(`Najmniejsza liczba (index - 1): nie ma liczby o indexie -1<br>`);
}

if (smallest_index <= numbahs.length) {
    document.writeln(`Najmniejsza liczba (index + 1): ${numbahs[smallest_index + 1]}<br>`);
} else {
    document.writeln(`Najmniejsza liczba (index + 1): nie ma liczby o indexie ${smallest_index + 1}<br>`);
}

let big_t10 = new Array();

for (let i = 0; i < numbahs.length; i++) {
    if (numbahs[i] > 10) {
        big_t10.push(numbahs[i]);
    }
}

let sums = new Array(100);
console.log("test");
console.log(`len: ${numbahs.length}`);
for (let i = 0; i < 100; i++) {
    let sum = 0;
    for (let j = 0; j <= i; j++) {
        sum += numbahs[j];
    }
    sums[i] = sum;
}

sums.sort((a, b) => a - b);
sums.reverse();

console.log(sums);

let counts = new Map();

for (let i = 0; i < numbahs.length; i++) {
    let num = numbahs[i];
    if (!counts.has(num)) {
        counts[num] = 1;
    } else {
        counts[num] += 1;
    }
}

let time3 = new Array();

let keys = counts.keys();
let res = keys.next();

document.writeln("Liczby co pojawiły się 3 lub więcej razy:<br>")
while (!res.done) {
    if (counts[res.value] >= 3) {
        document.write(`${res.value}  `);
    }
}

// zad5
let fib = new Array(100);

let a = 0;
let b = 1;
let tmp = 0;

console.log("Fibonnaci start");
for (let i = 0; i < 100; i++) {
    fib[i] = a;
    tmp = a;
    a = a + b;
    b = tmp;
    console.log(`Fibonnaci ${i}`);
}
console.log("Fibonnaci end");

console.log(fib);

let power2 = new Array(100);

for (let i = 0; i < 100; i++) {
    power2[i] = Math.pow(2, i);
}

console.log(power2);

let tab5_3 = new Array(100);

for (let i = 0; i < 100; i++) {
    tab5_3[i] = 3 + (3 * i);
}

console.log(tab5_3);

let tab5_4 = new Array(100);
for (let i = 0; i < 100; i++) {
    tab5_4[i] = Math.pow(2, i + 1);
}

console.log(tab5_4);


document.writeln("<br>");