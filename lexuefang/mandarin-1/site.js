// 乐学坊 Lexuefang · Mandarin I learning map (Jane, 2026-12-18)
// The same content and code as the TNIS Mandarin I map (../../tnis/mandarin-1/): when a TNIS station is added,
// it appears here too. Only these settings are different.
const SITE = {
  title: "乐学坊 · Mandarin I 学习地图",
  key: "lxf.m1.v1",      // own progress on each device, apart from the TNIS map
  map: "LM1",            // the tab names in the Lexuefang Sheet ("Mandarin I · Progress", …)
  mode: "learn",         // learned = right on two different days
  // Self-paced: the first station is open; the next one opens when 80% of a station is right. Open stations stay open.
  self: { pass: 0.8 },
  // Auto-save to Jane's own Sheet "Lexuefang Learning Map Data" (not the school's). Students sign in with a student code.
  // Paste the Apps Script web app URL (ends with /exec) here. Empty = no saving yet (progress stays on the device).
  sync: { url: "https://script.google.com/macros/s/AKfycbyH-qtGEimo3vvS4l4-9J60EnYRqDBWB2HorL_i7xoPQvDYQQDe8EmPpEjHvs0L4Ypt/exec", codes: true, extra: true },
  form: "",              // no Google Form
};
