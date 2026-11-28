export default async function handler(req, res) {
  const { endpoint } = req.query;
  if (!endpoint) return res.status(400).json({ error: "missing endpoint" });

  const url = `https://api.themoviedb.org/3/${endpoint}&api_key=${process.env.TMDB_KEY}`;
  const response = await fetch(url);
  const data = await response.json();

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(response.status).json(data);
}
