const number = document.getElementById('number');
const convertBtn = document.getElementById('convert-btn');
const output = document.getElementById('output');

const romObj = {
    1000: 'M',
    900: 'CM',
    500: 'D',
    400: 'CD',
    100: 'C',
    90: 'XC',
    50: 'L',
    40: 'XL',
    10: 'X',
    9: 'IX',
    5: 'V',
    4: 'IV',
    1: 'I',
}

const romanNum = (num) => {
    const roman = [];
    const sortedKeys = Object.keys(romObj).sort((a, b) => Number(b) - Number(a))
    for (const key of sortedKeys) {
        let k = Number(key)
        let value = romObj[key]
        while (num >= k) {
            roman.push(value);
            num -= k
        }
    }
    return roman.join('')
}

const responseFunc = (input) => {
    if (!input) {
        output.innerHTML = 'Please enter a valid number'
    } else if (input < 1) {
        output.innerHTML = 'Please enter a number greater than or equal to 1'
    } else if (input >= 4000) {
        output.innerHTML = 'Please enter a number less than or equal to 3999'
    } else {
        output.innerHTML = romanNum(input);
    }

    return
}

const responseFuncMain = (e) => {
    e.preventDefault();
    responseFunc(Number(number.value))
}
convertBtn.addEventListener('click', responseFuncMain);