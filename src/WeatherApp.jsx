import './WeatherApp.css'
import { useState } from 'react'

export const WeatherApp = () => {

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
    const apiKey = '178fc6569f8fa64a6b1b8da200fca282'
    const difKelvin = 273.15

    const [city, setCity] = useState('')
    const [weatherData, setWeatherData] = useState(null)
    const [errorMessage, setErrorMessage] = useState("")
    const [history, setHistory] = useState([]) // historial de ciudades

    const handleCityChange = (e) => {
        setCity(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const cityName = city.trim()
        if (!cityName) return

        fetch(`${urlBase}?q=${cityName}&appid=${apiKey}&lang=es`)
            .then(res => res.json())
            .then(data => {
                if (data.cod === "404") {
                    setErrorMessage(`Ciudad no encontrada: ${cityName}`)
                    setWeatherData(null)
                } else {
                    setWeatherData(data)
                    setErrorMessage("")
                    // agregar al historial si no está repetida
                    setHistory(prev => prev.includes(cityName) ? prev : [cityName, ...prev])
                }
            })
            .catch(err => {
                setErrorMessage("Error en la petición: " + err.message)
                setWeatherData(null)
            })
    }

    return (
        <div className="container">
            <h1>ZhylonWeatherAPP</h1>
            <form onSubmit={handleSubmit} className="form-responsive">
                <input
                    type="text"
                    placeholder="Ciudad"
                    value={city}
                    onChange={handleCityChange}
                />
                <button type="submit">Buscar</button>
            </form>

            {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

            {weatherData && (
                <div className="content">
                    <div className="weather-card">
                        <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                        <p><strong>La temperatura es:</strong> {(weatherData.main.temp - difKelvin).toFixed(1)} °C</p>
                        <p><strong>Sensación térmica:</strong> {(weatherData.main.feels_like - difKelvin).toFixed(1)} °C</p>
                        <p><strong>Temperatura mínima:</strong> {(weatherData.main.temp_min - difKelvin).toFixed(1)} °C</p>
                        <p><strong>Temperatura máxima:</strong> {(weatherData.main.temp_max - difKelvin).toFixed(1)} °C</p>
                        <p><strong>Humedad:</strong> {weatherData.main.humidity}%</p>

                        <div className="clima-block">
                            <p className='clima'><strong>Clima:</strong> {weatherData.weather[0].description}</p>
                            <img
                                src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                                alt={weatherData.weather[0].description}
                                className="weather-icon"
                            />
                        </div>
                    </div>

                    {history.length > 0 && (
                        <div className="history">
                            <h3>Historial</h3>
                            <ul>
                                {history.map((item, index) => (
                                    <li key={index} onClick={() => setCity(item)}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}