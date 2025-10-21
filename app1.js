let cash = [5000, 1000, 500, 100, 50, 20, 10];
let available = document.getElementById("cash");
let note = document.getElementById("notes");
let notes = document.getElementById("note");

function withdraw() {
    let amount = +prompt("Enter amount to withdraw:");
    let remainAmount = amount;
    let result = {};

    for (let i = 0; i < cash.length; i++) {
        let note = cash[i];
        if (remainAmount >= note) {
            result[note] = 1;
            remainAmount -= note;
        }
    }

    for (let i = 0; i < cash.length; i++) {
        let note = cash[i];
        if (remainAmount >= note) {
            let count = Math.floor(remainAmount / note);
            if (result[note]) {
                result[note] += count;
            } else {
                result[note] = count;
            }
            remainAmount -= note * count;
        }
    }

    if (remainAmount > "0") {
        alert("Cannot dispense the exact amount with available denominations: " + amount);
    } else {
        note.style.padding = "5px 25px";
        note.innerHTML += `<li>Amount:  ${amount} </li>`;
        available.innerHTML = `<h3>Denominations Available:</h3>`;
        for (let i = 0; i < cash.length; i++) {
            let note = cash[i];

            if (result[note]) {

                notes.innerHTML += `<li>${note} X  ${result[note]}</li>`;
            }
        }
    }
}

