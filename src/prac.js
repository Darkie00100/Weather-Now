const API_KEY = import.meta.env.VITE_OWM_API_KEY;

console.log("API Key exists:", !!API_KEY);
console.log("API Key length:", API_KEY?.length);
