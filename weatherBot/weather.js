
// import { application, response } from "express";
import { Telegraf } from "telegraf";
import axios from "axios";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json" with { type: "json" };
import { message } from "telegraf/filters";
import { number } from "zod";
const bot = new Telegraf("8512655206:AAFoqZpOLwWMLybmODRt47UmF1yn7SMwRK0");
countries.registerLocale(enLocale);
const userState = {};



// bot.command("paris", (ctx) => {
//   ctx.reply("Fetching the current weather for Paris... 🌤");
//   // Here you would call your Weather API function
// });

// bot.on("text", (ctx) => {
//   const message = ctx.message.text.toLowerCase();
//   if (message.includes("man")) {
//     ctx.reply(" You will be a good dev i know");
//   }
// });

// bot.on("text", (ctx) => {
//   const message = ctx.message.text.toLowerCase();
//   if (message.includes("hi")) {
//     ctx.reply(" say Aslamu alakum  ur Muslim");
//   }
// });




bot.start((item) => {
  const wellcomMessage =
    "Welcome to the Weather Buddy Bot,I can help you track weather and local time across the world, please Enter the  city  name you want to know the current Weather Condition of";

  item.reply(wellcomMessage);
});

bot.command("support", (ctx) => {
  ctx.reply("Need Help pleases Pray");
});


bot.telegram.setMyCommands([
  { command: "location", description: "Get Weather for My Place" },
  { command: "capital", description: "access the Capital city of nations" },
  { command: "support", description: "Get direct help from community" },
]);
bot.command("location",(ctx)=> {
  return ctx.reply("Please share your location for local weather:", {
    reply_markup: {
      keyboard: [
        [{ text: "📍 Share My Location", request_location: true }] // Added ': true'
      ],
      resize_keyboard: true,
      one_time_keyboard: false
    }
  });
})


bot.command("capital",(ctx)=> {
    const userId = ctx.from.id;
  userState[userId] = "CAPITAL_MODE"; // Set the state
   return ctx.reply("🌍 You are now in Capital Mode. Type a Nation name to find its capital, or click 'Back' to return to Weather mode.", {
    reply_markup: {
      keyboard: [
        [{ text: "🔙 Back to Weather" }] // A dedicated button to exit
      ],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
})







bot.on("location", async (ctx) => {
  // 1. Get coordinates from the message object
  const { latitude, longitude } = ctx.message.location;

  // 2. OpenWeather API can search by lat/lon instead of "q="
  const api = "0f540d62ac2a8f83a4072efbf95d8690";
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${api}&units=metric`;

  try {
    const response = await axios.get(url);
    const data = response.data;

    // 3. Reply to the user and remove the big location button from their keyboard
    ctx.reply(
      `📍 Current Location: ${data.name}\n` +
      `🏙️ Country : ${countries.getName(data.sys.country,"en")}\n`+
      `🌡 Temperature: ${data.main.temp}°C\n` +
      `☁️ Condition: ${data.weather[0].description}`,
      { reply_markup: { remove_keyboard: true } } 
    );
  } catch (error) {
    console.error(error);
    ctx.reply("❌ Error fetching weather for your coordinates.");
  }
});

async function getTheWeather(city) {
  const api = "0f540d62ac2a8f83a4072efbf95d8690";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=metric`;
  try {
    const response = await axios.get(url);
    const retredData = response.data;
    return retredData;
  } catch (error) {
    console.error(error);
    return null;
  }
}


async function getCaptial(name) {
    try {
        
  const isCode = name.length === 2;
    const url = isCode 
      ? `https://restcountries.com/v3.1/alpha/${name}` 
      : `https://restcountries.com/v3.1/name/${name}`;
      const response= await axios.get(url)
    const country=response.data[0]

    return {
        countryName:country.name.common,
        capital:country.capital?country.capital[0] :"no Cappital found"
        
    };
    } catch (error) {
       if (error.response && error.response.status === 404) {
      return null; 
    }
    console.error("API Error:", error.message);
    return null;
  }
        
    
}

bot.on("text", async (ctx) => {
    const userId=ctx.from.id
  const city = ctx.message.text.toLowerCase().trim()
  if (city === "🔙 Back to Weather" || city === "/cancel") {
    delete userState[userId]; // Reset their state
    return ctx.reply("✅ Returned to Weather Mode. Please enter a city name.", {
      reply_markup: { remove_keyboard: true } // Remove the back button
    });
  }
  if (city.startsWith("/")) return;
  
 if(!isNaN(city)) {
    return ctx.reply("🔢 It looks like you entered a number. Please provide a city name (e.g., 'London') or a Zip Code with a Country (e.g., '1000, ET')!")
 }

if (userState[userId] === "CAPITAL_MODE") {
    const captialInfo = await getCaptial(city);

  if (captialInfo) {
    
    // If it's a nation (like Ethiopia), show the Capital
    const weather = await getTheWeather(captialInfo.capital);
    let message = `🏛 <b>Nation:</b> ${captialInfo.countryName}\n`;
    message += `📍 <b>Capital City:</b> ${captialInfo.capital}\n`;
    message += `🌡 <b>Temp:</b> ${weather.main.temp}°C`;
    return ctx.reply(message, { parse_mode: "HTML" });
  } 
  else {
     const cityWeather = await getTheWeather(city);// 2. ONLY proceed if cityWeather is NOT null
if (cityWeather && cityWeather.sys) {
    const countryCode = cityWeather.sys.country;
    const nationFromCity = await getCaptial(countryCode); 

    if (nationFromCity) {
        let message = `🏙️ <b>City:</b> ${cityWeather.name}\n`;
        message += `🌍 <b>Nation:</b> ${nationFromCity.countryName}\n`;
        message += `📍 <b>Capital:</b> ${nationFromCity.capital}\n`;
        message += `🌡 <b>Temp:</b> ${cityWeather.main.temp}°C`;
        return ctx.reply(message, { parse_mode: "HTML" });
    }
} else {
      // Only show an error if BOTH fail
      return ctx.reply("🔍 I couldn't find a Nation or a City with that name.");
    }
    }
    
  }

  const fetchData = await getTheWeather(city);
  const dataWeather = fetchData;
  if (dataWeather && dataWeather.main) {
   
   const localName = countries.getName(dataWeather.sys.country, "en");
    ctx.reply(
      `🌍 City: ${dataWeather.name}\n` +
        `🏙️ Country: ${localName}\n` +
        `🌡 Temp :${dataWeather.main.temp}*C\n` +
        `☁️ Sky:${dataWeather.weather[0].description}`
    );
  } else {
    ctx.reply("🔍 I couldn't find specific weather for that location. Try adding a city name (e.g., 'London, UK' or 'Addis Ababa')!");
  }
  
});

bot.launch();
console.log(" the server is running in 2000");
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
