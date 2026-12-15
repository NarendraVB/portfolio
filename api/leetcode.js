// Vercel serverless function: GET /api/leetcode?u=<username>
// Proxies LeetCode's public GraphQL so the browser avoids CORS issues.
export default async function handler(req, res) {
  const u = String(req.query.u || "").trim();
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(u)) return res.status(400).json({ error: "bad username" });
  const query = `query($u:String!){
    allQuestionsCount{difficulty count}
    matchedUser(username:$u){ submitStats{ acSubmissionNum{difficulty count} } profile{ ranking } }
  }`;
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { u } }),
    });
    const j = await r.json();
    const m = j?.data?.matchedUser;
    if (!m) return res.status(404).json({ error: "user not found" });
    const get = (arr, d) => (arr.find((x) => x.difficulty === d) || {}).count || 0;
    const ac = m.submitStats.acSubmissionNum, all = j.data.allQuestionsCount;
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.json({
      total: get(ac, "All"), easy: get(ac, "Easy"), medium: get(ac, "Medium"), hard: get(ac, "Hard"),
      totalQ: get(all, "All"), easyQ: get(all, "Easy"), mediumQ: get(all, "Medium"), hardQ: get(all, "Hard"),
      ranking: m.profile?.ranking ?? null,
    });
  } catch (e) {
    return res.status(502).json({ error: "leetcode unreachable" });
  }
}
