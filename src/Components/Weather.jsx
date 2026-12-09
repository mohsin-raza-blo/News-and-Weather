
import React, { useEffect, useState } from 'react'
import axios from 'axios'

import { CiLocationOn } from "react-icons/ci";
import { WiDaySunny, WiHumidity, WiStrongWind, WiSunrise } from "react-icons/wi";
import { IoCloudyOutline } from "react-icons/io5";
import { BsCloudLightningRain } from "react-icons/bs";

import CarouselHeadlines from './CarouselHeadlines';

const Weather = () => {

    const locations = [
        'Multan', 'Lahore', 'Karachi', 'Islamabad',
        'Peshawar', 'Faisalabad', 'Jhang', 'Quetta'
    ];

    const [selectedLocation, setSelectedLocation] = useState('Multan');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const fetchWeather = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await axios.get(
                'https://api.weatherapi.com/v1/forecast.json',
                {
                    params: {
                        key: apiKey,
                        q: selectedLocation,
                        days: 5
                    }
                }
            );

            setWeatherData(response.data);

        } catch (error) {
            console.error('Weather API Error:', error);
            setError('Unable to fetch weather data.');
            setWeatherData(null);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather();
    }, [selectedLocation]);

    const getWeatherIcon = (condition) => {
        const value = condition?.toLowerCase() || '';

        if (value.includes('rain') || value.includes('drizzle')) {
            return <BsCloudLightningRain />;
        }

        if (value.includes('cloud') || value.includes('overcast')) {
            return <IoCloudyOutline />;
        }

        return <WiDaySunny />;
    };

    const current = weatherData?.current;
    const location = weatherData?.location;
    const today = weatherData?.forecast?.forecastday?.[0]?.day;

    const forecastDays = weatherData?.forecast?.forecastday || [];

    return (

        <div className="w-full flex flex-row items-stretch gap-2 sm:gap-3 p-2">

            {/* WEATHER CARD */}
            <div className="w-[40%] min-w-0 h-[360px] sm:h-[400px]
            rounded-xl sm:rounded-2xl p-2 sm:p-4
            bg-gradient-to-br from-sky-500 to-blue-700
            text-white shadow-lg overflow-hidden flex flex-col">

                {/* Location */}
                <div className="flex items-center justify-between gap-1">

                    <div className="flex items-center min-w-0">

                        <CiLocationOn className="text-lg sm:text-2xl shrink-0" />

                        <select
                            className="bg-transparent outline-none font-semibold
                            text-xs sm:text-base cursor-pointer w-full min-w-0"
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                        >
                            {locations.map(city => (
                                <option key={city} value={city} className="text-black">
                                    {city}
                                </option>
                            ))}
                        </select>

                    </div>

                    <span className="text-[9px] sm:text-xs hidden sm:block">
                        {location?.country}
                    </span>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex-1 flex items-center justify-center text-xs sm:text-sm">
                        Loading...
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="flex-1 flex items-center justify-center text-xs text-center">
                        {error}
                    </div>
                )}

                {/* Weather Information */}
                {!loading && current && today && (

                    <div className="flex-1 flex flex-col justify-between mt-2 min-h-0">

                        {/* Temperature */}
                        <div>

                            <div className="flex items-center justify-between gap-1">

                                <div className="min-w-0">

                                    <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold">
                                        {Math.round(current.temp_c)}°
                                    </h2>

                                    <p className="text-[10px] sm:text-sm mt-1 truncate">
                                        {current.condition.text}
                                    </p>

                                    <p className="text-[9px] sm:text-xs mt-1">
                                        Feels {Math.round(current.feelslike_c)}°
                                    </p>

                                </div>

                                <div className="text-4xl sm:text-6xl md:text-7xl shrink-0">
                                    {getWeatherIcon(current.condition.text)}
                                </div>

                            </div>

                            <div className="flex justify-between text-[10px] sm:text-xs mt-2">
                                <span>H: {Math.round(today.maxtemp_c)}°</span>
                                <span>L: {Math.round(today.mintemp_c)}°</span>
                            </div>

                        </div>

                        {/* Weather Details */}
                        <div className="grid grid-cols-3 gap-1 sm:gap-2">

                            <div className="bg-white/15 rounded-lg p-1 sm:p-2 text-center">
                                <WiHumidity className="text-lg sm:text-2xl mx-auto" />
                                <p className="text-[9px] sm:text-xs">
                                    {current.humidity}%
                                </p>
                                <p className="text-[8px] sm:text-[10px]">Humidity</p>
                            </div>

                            <div className="bg-white/15 rounded-lg p-1 sm:p-2 text-center">
                                <WiStrongWind className="text-lg sm:text-2xl mx-auto" />
                                <p className="text-[9px] sm:text-xs">
                                    {current.wind_kph}
                                </p>
                                <p className="text-[8px] sm:text-[10px]">Wind</p>
                            </div>

                            <div className="bg-white/15 rounded-lg p-1 sm:p-2 text-center">
                                <WiSunrise className="text-lg sm:text-2xl mx-auto" />
                                <p className="text-[8px] sm:text-xs">
                                    {today.astro?.sunrise || '--'}
                                </p>
                                <p className="text-[8px] sm:text-[10px]">Sunrise</p>
                            </div>

                        </div>

                        {/* Forecast */}
                        <div className="border-t border-white/20 pt-2">

                            <h3 className="text-[10px] sm:text-sm font-semibold mb-2">
                                5 Days Forecast
                            </h3>

                            <div className="flex justify-between gap-1">

                                {forecastDays.map((day, index) => (

                                    <div
                                        key={day.date}
                                        className="flex flex-col items-center text-center min-w-0"
                                    >

                                        <p className="text-[8px] sm:text-[10px]">
                                            {index === 0
                                                ? 'Today'
                                                : new Date(day.date).toLocaleDateString(
                                                    'en-US',
                                                    { weekday: 'short', timeZone: 'UTC' }
                                                )
                                            }
                                        </p>

                                        <div className="text-base sm:text-2xl">
                                            {getWeatherIcon(day.day.condition.text)}
                                        </div>

                                        <p className="text-[8px] sm:text-[10px]">
                                            {Math.round(day.day.maxtemp_c)}°
                                        </p>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                )}

            </div>

            {/* TOP HEADLINES */}
            <div className="w-[60%] min-w-0 h-[360px] sm:h-[400px]">

                <CarouselHeadlines />

            </div>

        </div>
    );
};

export default Weather;
