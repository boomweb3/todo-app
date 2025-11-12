function calculateBMI() {
  let height = Number(document.getElementById("height").value);
  let weight = Number(document.getElementById("weight").value);

  let heightInCm = height * 2.54;
  let weightInKg = weight / 2.2046;
  let heightInMeters = heightInCm/100;

  let bmi = weightInKg/(heightInMeters**2);

  document.getElementById('output').textContent = "Your BMI is " + bmi.toFixed(2);
  console.log("Height (cm): ", heightInCm);
  console.log("Weight (kg): ", weightInKg);
  console.log("BMI: ", bmi);  
}