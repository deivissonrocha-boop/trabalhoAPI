function buscarClima() {
    const apiKey = "a08aa969686767ce46fd49de4304cba1";
    const cidade = document.getElementById("cidadeInput").value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade},BR&appid=${apiKey}&units=metric&lang=pt_br`)
    .then(response => response.json())
    .then(dados => {
        console.log(dados);

        document.getElementById("cidade").innerText = "Cidade: " + dados.name;
        document.getElementById("temp").innerText = "Temperatura: " + dados.main.temp + " °C";
        document.getElementById("clima").innerText = "Clima: " + dados.weather[0].description;
        document.getElementById("umidade").innerText = "Umidade: " + dados.main.humidity + "%";
        document.getElementById("vento").innerText = "Vento: " + dados.wind.speed + " m/s";
    })
    .catch(error => {
        console.log("Erro:", error);
    });
}