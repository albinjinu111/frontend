// Sample data for the preview. Replace with calls to your ASP.NET Core Web API
// (for example GET /api/providers) when the backend is ready.
export const MOODS = [
  { id: "stress", label: "Stressed" },
  { id: "lonely", label: "Lonely" },
  { id: "tired", label: "Emotionally exhausted" },
  { id: "low", label: "Low or anxious for weeks" },
];

export const LANGS = ["English", "Malayalam", "Hindi"];

// type: "psy" = verified psychologist, "cp" = non-clinical conversation partner
export const PROVIDERS = [
  { id: 1, name: "Dr. Anjali Menon", type: "psy", role: "Clinical psychologist", exp: 9, langs: ["English", "Malayalam"], svc: "Counselling", fee: 900, focus: ["low", "stress"], today: true, slots: ["10:00", "11:30", "16:00"], bio: "Works with anxiety, low mood and exam or work stress." },
  { id: 2, name: "Rahul Nair", type: "cp", role: "Conversation partner", exp: 3, langs: ["Malayalam", "English"], svc: "Listening", fee: 300, focus: ["lonely", "tired"], today: true, slots: ["18:00", "19:00", "20:30"], bio: "A calm ear for evenings when you just need to talk." },
  { id: 3, name: "Dr. Arjun Pillai", type: "psy", role: "Counselling psychologist", exp: 12, langs: ["English", "Hindi", "Malayalam"], svc: "Counselling", fee: 1200, focus: ["low", "tired", "stress"], today: false, slots: ["09:30", "14:00"], bio: "Long-term support for burnout, grief and relationship strain." },
  { id: 4, name: "Fathima Basheer", type: "cp", role: "Conversation partner", exp: 4, langs: ["Malayalam", "Hindi"], svc: "Listening", fee: 350, focus: ["lonely", "stress"], today: false, slots: ["11:00", "15:30", "17:00"], bio: "Peer support for students and people living away from home." },
  { id: 5, name: "Dr. Sneha Thomas", type: "psy", role: "Clinical psychologist", exp: 7, langs: ["English", "Malayalam"], svc: "Therapy", fee: 1000, focus: ["low", "stress"], today: true, slots: ["12:00", "17:30"], bio: "Structured therapy for anxiety and persistent low mood." },
  { id: 6, name: "Meera Krishnan", type: "cp", role: "Conversation partner", exp: 2, langs: ["English", "Hindi"], svc: "General conversation", fee: 250, focus: ["tired", "lonely"], today: true, slots: ["13:00", "19:30"], bio: "Relaxed, judgement-free conversation after a long week." },
];
