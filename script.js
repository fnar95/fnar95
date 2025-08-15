document.addEventListener('DOMContentLoaded', () => {
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultArea = document.getElementById('result');

    calculateBtn.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);

        // إعادة تعيين الأنماط السابقة
        resultArea.innerHTML = '';
        resultArea.className = 'result-area';
        resultArea.style.opacity = 0;


        if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            displayError('الرجاء إدخال قيم صحيحة للطول والوزن.');
            return;
        }

        // تحويل الطول من سم إلى متر
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const bmiFormatted = bmi.toFixed(2);

        displayResult(bmiFormatted);
    });

    function displayError(message) {
        resultArea.innerHTML = `<p style="color: #e74c3c;">${message}</p>`;
        // Trigger reflow to restart animation
        void resultArea.offsetWidth;
        resultArea.style.opacity = 1;
    }

    function displayResult(bmi) {
        let category = '';
        let categoryClass = '';

        if (bmi < 18.5) {
            category = 'نقص في الوزن';
            categoryClass = 'underweight';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = 'وزن طبيعي';
            categoryClass = 'normal';
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = 'زيادة في الوزن';
            categoryClass = 'overweight';
        } else {
            category = 'سمنة';
            categoryClass = 'obese';
        }

        resultArea.innerHTML = `
            <h3>${bmi}</h3>
            <p>مؤشر كتلة جسمك هو <strong>${bmi}</strong>، وهذا يعتبر <strong>${category}</strong>.</p>
        `;

        resultArea.classList.add(categoryClass);

        // Trigger reflow to restart animation
        void resultArea.offsetWidth;
        resultArea.style.opacity = 1;
    }
});
