// Fake in-memory database for VulnBank
// This is intentionally insecure for learning purposes

const users = [
  { id: 1, username: "admin", password: "admin123", role: "admin", balance: 500000 },
  { id: 2, username: "rahim", password: "rahim1234", role: "user", balance: 12500 },
  { id: 3, username: "karim", password: "karim5678", role: "user", balance: 87300 },
];

const flags = {
  sqli: "FLAG{sql_1nj3ct10n_m4st3r}",
  idor: "FLAG{1d0r_4cc3ss_byp4ss}",
  brute: "FLAG{brut3_f0rc3_w1nn3r}",
  exposure: "FLAG{s3ns1t1v3_d4t4_l34k}",
  hidden: "FLAG{r0b0ts_txt_r3c0n}",
  xss: "FLAG{xss_scr1pt_1nj3ct3d}",
};

// In-memory storage for comments
let comments = [
  { id: 1, author: "admin", text: "Welcome to VulnBank learning platform!" },
];

module.exports = {
  users,
  flags,
  comments,
};
