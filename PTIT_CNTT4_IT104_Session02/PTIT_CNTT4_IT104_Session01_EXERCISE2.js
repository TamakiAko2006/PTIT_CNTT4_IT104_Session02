

function greetingWithWeather(name, weather) {
    if(weather === "sunny") {
        return `chào ${name}! hôm nay trời nắng tuyệt vời !`;
    }

    if(weather === "rainy") {
        return `chào ${name}! hôm nay trời mưa, hãy mang theo ô!`;
    }

    if(weather === "cloudy") {
        return `chào ${name}! hôm nay thời tiết không xác định!`;
    }
}

console.log(greetingWithWeather("Nguyễn An", "sunny"));
console.log(greetingWithWeather("Lê Nam", "rainy"));
console.log(greetingWithWeather("Trần Tâm", "cloudy"));