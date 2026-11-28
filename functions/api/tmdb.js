export async function onRequest(context) {
  const { searchParams } = new URL(context.request.url);
  const endpoint = searchParams.get("endpoint");
  if (!endpoint) return new Response("missing endpoint", { status: 400 });

  // Forward any extra query params (genre filters, search queries, etc.)
  searchParams.delete("endpoint");
  const extraParams = searchParams.toString();
  const url = `https://api.themoviedb.org/3/${endpoint}?api_key=${context.env.TMDB_KEY}${extraParams ? "&" + extraParams : ""}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
