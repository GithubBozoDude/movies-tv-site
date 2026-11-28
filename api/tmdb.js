export default async function handler(req, res) {
  const { endpoint, ...rest } = req.query;
  if (!endpoint) return res.status(400).json({ error: "missing endpoint" });

  // Forward any extra query params (genre filters, search queries, etc.)
  const extraParams = new URLSearchParams(rest).toString();
  const url = `https://api.themoviedb.org/3/${endpoint}?api_key=${process.env.TMDB_KEY}${extraParams ? "&" + extraParams : ""}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
