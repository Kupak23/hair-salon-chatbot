import express from "express";
body.entry.forEach(entry => {
const event = entry.messaging && entry.messaging[0];
if (!event) return;
const sender = event.sender && event.sender.id;
if (!sender) return;


if (event.message && event.message.text) {
handleMessage(sender, event.message.text);
} else if (event.postback) {
handlePostback(sender, event.postback.payload);
}
});
res.status(200).send('EVENT_RECEIVED');
} else {
res.sendStatus(404);
}
});


// --- Handle incoming messages
async function handleMessage(sender, text) {
const lang = getLang(text);
const intent = detectIntent(text, lang);


const responses = {
hu: {
greeting: 'Szia! Én vagyok a fodrászat asszisztense 😊 Miben segíthetek?',
price: 'Árlista:\n- Női hajvágás: 6 500 Ft\n- Férfi hajvágás: 4 500 Ft\n- Festés: 12 000 Ft-tól\n- Balayage: 18 000 Ft-tól',
services: 'Szolgáltatásaink:\n✂ Női/Férfi/Gyerek hajvágás\n🎨 Festés, melír, balayage\n💆 Kezelések\nSzeretnél időpontot?',
appointment: 'Rendben! Melyik nap és időpont lenne jó számodra? Írd meg pl.: 2025-12-10 15:00',
cancel: 'Rendben! Add meg, melyik időpontot szeretnéd lemondani vagy módosítani (rendelkezésre álló formátum: YYYY-MM-DD HH:MM).',
hours: 'Nyitvatartás:\nH–P: 9:00–19:00\nSzo: 9:00–14:00\nVasárnap zárva.',
address: 'Címünk: Budapest, Fodrász utca 12. (Belváros)',
unknown: 'Nem teljesen értem. Árlista, időpont, cím vagy nyitvatartás érdekel?'
},
en: {
greeting: 'Hi! I’m the hair salon assistant 😊 How can I help you?',
price: 'Price list:\n- Women\'s haircut: 20€\n- Men\'s haircut: 15€\n- Coloring: from 40€\n- Balayage: from 60€',
services: 'Our services:\n✂ Women\'s/Men\'s/Kids haircut\n🎨 Color, highlights, balayage\n💆 Treatments\nWould you like to book an appointment?',
appointment: 'Great! What day and time would work for you? Reply e.g. 2025-12-10 15:00',
cancel: 'Sure! Which appointment would you like to cancel or reschedule? (YYYY-MM-DD HH:MM)',
hours: 'Opening hours:\nMon–Fri: 9:00–19:00\nSat: 9:00–14:00\nSunday closed.',
address: 'Our address: Budapest, Fodrász street 12 (City Centre)',
unknown: "I didn't understand. Are you asking about prices, appointment, location or opening hours?"
}
};


await sendText(sender, responses[lang][intent] || responses[lang].unknown);
}


// --- Handle simple postbacks (if used later)
async function handlePostback(sender, payload) {
// Placeholder for future postback handling (e.g., quick replies)
if (payload === 'BOOK_APPOINTMENT') {
await sendText(sender, 'Please provide a preferred date and time (YYYY-MM-DD HH:MM)');
} else {
await sendText(sender, 'Thanks — we received your request.');
}
}


// --- Send message to Facebook
async function sendText(psid, text) {
const url = `https://graph.facebook.com/v17.0/me/messages?access_token=${PAGE_ACCESS_TOKEN}`;
try {
const res = await fetch(url, {
method: 'POST',
body: JSON.stringify({ recipient: { id: psid }, message: { text } }),
headers: { 'Content-Type': 'application/json' }
});
const j = await res.json();
if (j.error) console.error('FB API error', j);
} catch (err) {
console.error('Send error', err);
}
}


// --- Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Hair Salon Bot running on port ${PORT}`));