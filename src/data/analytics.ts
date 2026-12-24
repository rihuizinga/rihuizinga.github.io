// Gegevens van je Firebase-project (zie "Statistieken" in de README).
// Deze waarden zijn niet geheim: de beveiliging zit in firestore.rules.
// Zolang ze leeg zijn wordt er niets gemeten en toont /analytics voorbeelddata.
export const firebaseConfig = {
  apiKey: 'AIzaSyC7JC-Ic32mKpn30ZoeEnOLl0iFc8v0VDI',
  authDomain: 'portfolio-analytics-56dd6.firebaseapp.com',
  projectId: 'portfolio-analytics-56dd6',
};

export const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
export const documentsUrl = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

// Browsers met deze sleutel in localStorage tellen niet mee (je eigen bezoeken).
export const IGNORE_KEY = 'stats-ignore';
