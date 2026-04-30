const admin = require("firebase-admin");
const axios = require("axios");

// CONFIGURARE FIREBASE
// Aici trebuie să pui datele din fișierul JSON (Service Account) 
// pe care îl descarci din Firebase -> Project Settings -> Service Accounts
const serviceAccount = {
  "project_id": "databaselol-5d2f1",
  // ... restul datelor din JSON-ul tău ...
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://databaselol-5d2f1-default-rtdb.firebaseio.com"
});

const db = admin.database();
const DISCORD_WEBHOOK = "https://discordapp.com/api/webhooks/1499474912346116297/zUIu5gCWf_sfCbBHcdByOKJSYgYga0iMEkluWrU3xf2mLTxJY-UbPQzHJv8R72B36y7H";

console.log("🚀 Serverul a pornit și monitorizează Firebase 24/7...");

let seOcupaAcum = false;

db.ref('/').on('child_added', async (snapshot) => {
    if (seOcupaAcum) return;
    
    const data = snapshot.val();
    const key = snapshot.key;

    if (data) {
        seOcupaAcum = true;
        try {
            await axios.post(DISCORD_WEBHOOK, {
                username: "Reaper Bot 24/7",
                content: "🎯 **INFO NOUĂ:**\n```json\n" + JSON.stringify(data, null, 2) + "\n```"
            });
            
            await db.ref('/' + key).remove();
            console.log("Trimis și șters: " + key);
        } catch (err) {
            console.error("Eroare:", err.message);
        }
        seOcupaAcum = false;
    }
});