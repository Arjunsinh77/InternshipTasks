function convertTemp() {

    let temp = Number(document.getElementById("temp").value);
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if(temp === "" || isNaN(temp)){
        result.innerHTML = "Please enter a valid number";
        return;
    }

    if(unit === "celsius"){
        let fahrenheit = (temp * 9/5) + 32;
        result.innerHTML =
        `Result: ${fahrenheit.toFixed(2)} °F`;
    }
    else{
        let celsius = (temp - 32) * 5/9;
        result.innerHTML =
        `Result: ${celsius.toFixed(2)} °C`;
    }
}