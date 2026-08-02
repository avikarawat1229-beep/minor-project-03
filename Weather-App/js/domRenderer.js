let mapInstance = null;

export const renderWeather = (data) => {
    const container = document.getElementById("weather-result");
    if (!container) return;
    
    const {
      name,
      main: { temp, feels_like, humidity },
      wind: { speed },
      weather,
      coord: { lat, lon },
    } = data;

    const { description, icon } = weather[0];
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    console.log(iconUrl);

    container.innerHTML = `
     <!-- Left Card: Temp & Weather Icon -->
    <div class="backdrop-blur-lg bg-slate-900/40 p-6 rounded-2xl border border-white/10 flex flex-col justify-between items-center text-center shadow-lg">
      <div class="text-xs uppercase tracking-widest text-slate-400">Current Weather</div>
      <img src="${iconUrl}" alt="${description}" class="w-32 h-32 drop-shadow-md " />
      <div>
        <h2 class="text-5xl font-extrabold tracking-tight">${Math.round(temp)}°C</h2>
        <p class="text-sm font-medium text-slate-300 capitalize mt-1">${description}</p>
        <p class="text-xs text-slate-400 mt-2">Feels like ${Math.round(feels_like)}°C</p>
      </div>
    </div>

    <div class="backdrop-blur-lg bg-slate-900/40 p-6 rounded-2xl border border-white/10 grid grid-cols-1 gap-4 shadow-lg justify-center content-center">
      <h3 class="text-sm font-semibold tracking-wider text-slate-400 uppercase text-center mb-2">${name} Details</h3>
      
      <div class="flex items-center justify-between border-b border-white/5 pb-2">
        <span class="text-slate-400 text-sm">💧 Humidity</span>
        <span class="font-bold text-violet-400">${humidity}%</span>
      </div>
      
      <div class="flex items-center justify-between border-b border-white/5 pb-2">
        <span class="text-slate-400 text-sm">💨 Wind Speed</span>
        <span class="font-bold text-blue-400">${speed} m/s</span>
      </div>

       <div class="flex items-center justify-between">
        <span class="text-slate-400 text-sm">📍 Position</span>
        <span class="text-xs font-mono text-slate-300">${lat.toFixed(2)}°, ${lon.toFixed(2)}°</span>
      </div>

      <div class="backdrop-blur-lg bg-slate-900/40 p-4 rounded-2xl border border-white/10 shadow-lg flex flex-col gap-2">
      <div class="text-xs uppercase tracking-widest text-slate-400 px-2 font-medium">Live City Location Map</div>
      <div id="weather-map" class="w-full flex-grow border border-white/10 shadow-inner"></div>
    </div>
    `;

    if(mapInstance !== null) {
      mapInstance.remove();
    }

     mapInstance = L.map('weather-map', { zoomControl: false }).setView([lat, lon], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' , {
      attribution: '&copy; OpenStreetMap'
    }).addTo(mapInstance);

     L.marker([lat, lon]).addTo(mapInstance)
    .bindPopup(`<b style="color:#0f172a">${name}</b>`)
    .openPopup();
};

export const renderError = (message) => {
  const container = document.getElementById("weather-result");
  if(!container) return;

  container.innerHTML = `
   <div class = "error-message">
      <p>⚠️ ${message}</p>
   </div>
  `
};
