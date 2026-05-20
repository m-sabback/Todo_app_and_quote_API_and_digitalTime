let urlLink = `https://motivational-spark-api.vercel.app/api/quotes/random`;

export async function getRandomQuote() {
  let q;
  try {
    const res = await fetch(urlLink);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      const text = await res.text();
      throw new Error("Expected JSON but got : " + text.slice(0, 300));
    }
    const data = await res.json();
    q = data;
    //console.log(q);
  } catch (error) {
    console.error("Error fetching quotes", error);
  }
  //console.log(q.quote, q.author);
  //this will return quotes
  return q;
}
