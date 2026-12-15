// Vercel serverless function: GET /api/tryhackme?u=<username>
// Reads TryHackMe's public profile API, the same data shown on tryhackme.com/p/<username>.
export default async function handler(req, res) {
  const u = String(req.query.u || "").trim();
  if (!/^[A-Za-z0-9_.-]{1,40}$/.test(u)) return res.status(400).json({ error: "bad username" });
  const base = "https://tryhackme.com/api/v2";
  const get = async (path) => {
    const r = await fetch(base + path, { headers: { accept: "application/json" } });
    if (!r.ok) throw new Error("status " + r.status);
    return r.json();
  };
  try {
    const [p, certs] = await Promise.all([
      get(`/public-profile?username=${encodeURIComponent(u)}`),
      get(`/certificates/public-list?page=1&limit=50&sort=Newest&username=${encodeURIComponent(u)}`).catch(() => null),
    ]);
    const d = p?.data;
    if (!d) return res.status(404).json({ error: "user not found" });
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.json({
      live: true,
      rank: d.rank, topPercentage: d.topPercentage, rooms: d.completedRoomsNumber, badges: d.badgesNumber,
      streak: d.streak, largestStreak: d.largestStreak, points: d.totalPoints, level: d.level, league: d.leagueTier,
      paths: (certs?.data?.docs || []).map((c) => c.title).filter(Boolean),
    });
  } catch (e) {
    return res.status(502).json({ error: "tryhackme unreachable" });
  }
}
