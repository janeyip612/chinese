// 乐学坊 Lexuefang · Mandarin II learning map (Jane, 2026-12-18)
// The same content and code as the TNIS Mandarin II map (../../tnis/mandarin-2/): when a TNIS station is added,
// it appears here too. Only these settings are different.
const SITE = {
  title: "乐学坊 · Mandarin II 学习地图",
  key: "lxf.m2.v1",      // own progress on each device, apart from the TNIS map
  map: "LM2",            // the tab names in the Lexuefang Sheet ("Mandarin II · Progress", …)
  mode: "learn",         // learned = right on two different days
  // Self-paced: the path starts with last year's stations (y1–y8), then Semester 1, then Semester 2.
  // The next station opens when 80% of a station is right. Open stations stay open.
  self: { pass: 0.8, first: ["y1", "y2", "y3", "y4", "y5", "y6", "y7", "y8"] },
  // Same Sheet and web app URL as the Mandarin I map; the same student code works on both.
  sync: { url: "https://script.google.com/macros/s/AKfycbyH-qtGEimo3vvS4l4-9J60EnYRqDBWB2HorL_i7xoPQvDYQQDe8EmPpEjHvs0L4Ypt/exec", codes: true, extra: true },
  form: "",              // no Google Form
};
