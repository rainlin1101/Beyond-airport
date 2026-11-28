// Internal hosts may set this hook before the application script.
// Enforce access to the complete HTML at the origin / reverse proxy.
async function openInternalSession(){
  if(typeof window.BeyondAirportSession==='function') await window.BeyondAirportSession();
}
