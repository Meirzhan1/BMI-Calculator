document.getElementById('bmiForm').addEventListener('submit', function (event) {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (weight <= 0 || height <= 0) {
        alert("Height and weight must be positive numbers!");
        event.preventDefault();
    }
});
