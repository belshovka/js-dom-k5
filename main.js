const form = document.querySelector('form[name="info"]');
const tableBody = document.querySelector('table tbody');

const nameInput = document.getElementById('name');
const numberInput = document.getElementById('number');
const bankInput = document.getElementById('bank');
const processorInputs = document.querySelectorAll('input[name="processor"]');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

const cardName = document.getElementById('cardName');
const cardNumber = document.getElementById('cardNumber');
const cardBank = document.getElementById('cardBank');
const cardProcessor = document.getElementById('cardProcessor');
const cardDate = document.getElementById('cardDate');

nameInput.addEventListener('input', updateCard);
numberInput.addEventListener('input', updateCard);
bankInput.addEventListener('change', updateCard);
processorInputs.forEach(input => input.addEventListener('change', updateCard));
monthInput.addEventListener('change', updateCard);
yearInput.addEventListener('change', updateCard);

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value;
    const number = numberInput.value;
    const bank = bankInput.value;
    const processor = document.querySelector('input[name="processor"]:checked').value;
    const month = monthInput.value;
    const year = yearInput.value;

    addTableRow(name, number, bank, processor, month, year);

    form.reset();
    cardName.textContent = 'Your Name';
    cardNumber.textContent = '0000 0000 0000 0000';
    cardBank.textContent = 'Bank';
    cardProcessor.textContent = 'Processor';
    cardDate.textContent = 'MM/YY';
});

function updateCard() {
    const name = nameInput.value || 'Your Name';
    const number = numberInput.value || '0000000000000000';
    const bank = bankInput.value || '';
    const processor = document.querySelector('input[name="processor"]:checked')?.value || '';
    const month = monthInput.value || 'MM';
    const year = yearInput.value || 'YY';

    cardName.textContent = name.toUpperCase();
    cardNumber.textContent = formatCardNumber(number);
    cardBank.textContent = getBankName(bank) || 'Bank';
    cardProcessor.textContent = getProcessorName(processor) || 'Processor';
    cardDate.textContent = `${month}/${year}`;
}

function formatCardNumber(number) {
    return number.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
}

function getBankName(bankValue) {
    const banks = {
        'bank1': 'Bank 1',
        'bank2': 'Bank 2',
        'bank3': 'Bank 3',
    };
    return banks[bankValue] || bankValue;
}

function getProcessorName(processorValue) {
    const processors = {
        'processor1': 'Processor 1',
        'processor2': 'Processor 2',
        'processor3': 'Processor 3',
    };
    return processors[processorValue] || processorValue;
}

function addTableRow(name, number, bank, processor, month, year) {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${name}</td>
        <td>${formatCardNumber(number)}</td>
        <td>${getBankName(bank)}</td>
        <td>${getProcessorName(processor)}</td>
        <td>${month}/${year}</td>
    `;

    tableBody.appendChild(row);
}

/*
document.forms.<formName>.elements
formElement.{onfocus , onblur}
formElement.focus()
form.addEventListener("{focusin , focusout}")
{formElement , form}.{onchange , oninput , oncut , oncopy, onpaste}
form.onsubmit
form.reset()
*/