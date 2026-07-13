const btn = document.querySelector('#btn');
const text = document.querySelector('#text');
const square = document.querySelector('#square');
const e_btn = document.querySelector('#e_btn');
const range = document.querySelector('#range');
const circle = document.querySelector('#circle');
const rangeSpan = document.querySelector('#range-span');

btn.addEventListener('click', function () {
    const colorSquare = text.value
    square.style.backgroundColor = colorSquare
});

e_btn.style.display = 'none';

range.addEventListener('input', function (event) {
    span = rangeSpan.textContent = `${event.target.value}%`
    circle.style.width = span;
    circle.style.height = span;
});
