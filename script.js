console.log("JS LOADED ✅");

document.getElementById("form").addEventListener("submit", async function (e) {
    e.preventDefault();

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Processing... ⏳";
    resultDiv.style.color = "white";

    const data = {
        Age: document.getElementById("Age").value,
        Sex: document.getElementById("Sex").value,
        ChestPainType: document.getElementById("ChestPainType").value,
        RestingBP: document.getElementById("RestingBP").value,
        Cholesterol: document.getElementById("Cholesterol").value,
        FastingBS: document.getElementById("FastingBS").value,
        RestingECG: document.getElementById("RestingECG").value,
        MaxHR: document.getElementById("MaxHR").value,
        ExerciseAngina: document.getElementById("ExerciseAngina").value,
        Oldpeak: document.getElementById("Oldpeak").value,
        ST_Slope: document.getElementById("ST_Slope").value
    };

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        console.log("Response:", result);

        if (result.result === 1) {
            resultDiv.innerHTML = "⚠️ High Risk of Heart Disease";
            resultDiv.style.color = "maroon";
        } else {
            resultDiv.innerHTML = "✅ Low Risk of Heart Disease";
            resultDiv.style.color = "lightgreen";
        }

    } catch (error) {
        console.log(error);
        resultDiv.innerHTML = "Error occurred!";
    }
});