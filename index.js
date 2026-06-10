const PI = 3.14159;
let radius;
let circumference;

document.getElementById("calculate").onclick = function() {
    radius = document.getElementById("radius").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("Myh3").textContent = circumference + " cm";
}