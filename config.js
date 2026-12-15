// Hühner Hugos App – Einstellungen (gilt für die Seite und für das Hintergrundskript)
self.HH_CONFIG = {
  // Web-App-Adresse der Kunden-App (Apps Script → Bereitstellungen verwalten, endet auf /exec)
  app: "https://script.google.com/macros/s/AKfycbz0fYRTGUORLT_wExZwyMx7QFsOkvLMkf168veiB62bzYJM4jK0Kn6EinvHc72GvR3E/exec",

  // Web-App-Adresse der Hühnerkasse (für die Team-Anmeldung mit Name@huehner-hugos.de, endet auf /exec)
  kasse: "https://script.google.com/macros/s/AKfycbxIyi9QPupNlK0_XrkXsNFDLP5n8fMBP07jB5lYi8iKmc0me6Y14VVXELysd3RaYX5L/exec",

  // Firebase (Benachrichtigungen). Diese Werte sind nicht geheim.
  firebase: {
    apiKey: "AIzaSyCeDhiQFR6YHwlPTQrv_7622YEqV6C5FPU",
    authDomain: "huehner-hugos.firebaseapp.com",
    projectId: "huehner-hugos",
    storageBucket: "huehner-hugos.firebasestorage.app",
    messagingSenderId: "59155540861",
    appId: "1:59155540861:web:b04dcbe95eca5a7b31ba14",
  },

  // Firebase → Projekteinstellungen → Cloud Messaging → Web-Push-Zertifikate → Schlüsselpaar (der lange öffentliche Schlüssel)
  vapidKey: "BOCQij5guulRJWeyeaAU3ynLMuYNcg8dqXnWl121wptDPhweVU3i9oAqCkuylhm9JKrkwMSRg8gckBHLkLCwOtM",
};
