export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query");

    if (!query) {
      return new Response(JSON.stringify({ error: "No query provided" }), {
        status: 400,
      });
    }

    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${query}`
    );

    if (!res.ok) {
      throw new Error("Wikipedia fetch failed");
    }

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: 200,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        title: "Jharkhand Tourism",
        extract: "This destination is part of Jharkhand tourism project showcasing eco and cultural heritage.",
      }),
      { status: 200 }
    );
  }
}