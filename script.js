// 1. حساب السعرات بناءً على الطول والوزن والعمر
function calculateFitness() {
    const age = document.getElementById('age').value;
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const gender = document.getElementById('gender').value;

    if(age && height && weight) {
        // معادلة Mifflin-St Jeor
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        bmr = (gender === 'male') ? bmr + 5 : bmr - 161;
        
        let maintenance = Math.round(bmr * 1.55); // نشاط متوسط
        
        document.getElementById('maint').innerText = maintenance;
        document.getElementById('cut').innerText = maintenance - 500;
        document.getElementById('bulk').innerText = maintenance + 500;
        
        document.getElementById('target-val').innerText = maintenance;
        document.getElementById('results').style.display = 'grid';
    } else {
        alert("Please fill all fields!");
    }
}

// 2. إضافة الوجبات وحساب المجموع
let currentTotal = 0;
function addMeal() {
    const name = document.getElementById('meal-name').value;
    const cal = parseInt(document.getElementById('meal-cal').value);
    const list = document.getElementById('meal-list');

    if(name && cal) {
        currentTotal += cal;
        document.getElementById('total-val').innerText = currentTotal;

        const li = document.createElement('li');
        li.innerHTML = `<span>${name}</span> <span>${cal} kcal</span>`;
        list.appendChild(li);

        document.getElementById('meal-name').value = '';
        document.getElementById('meal-cal').value = '';
    }
}

// 3. عبارات تحفيزية علمية
const quotes = [
    "Hustle for that muscle.",
    "Abs are made in the kitchen, revealed in the gym.",
    "Consistency over Perfection.",
    "Don't stop until you're proud."
];

window.onload = () => {
    document.getElementById('quote').innerText = quotes[Math.floor(Math.random() * quotes.length)];
};