import Movies from "@/app/components/Movies";
import { MovieResponse } from "@/lib/types";

const token = process.env.TMDB_TOKEN;

async function fetchSearch(query: string): Promise<MovieResponse> {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${query}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return await res.json();
}

export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const {q} = await searchParams;
  const search = await fetchSearch(q);

  return (
    <>
      <h3 className="font-bold border-b mb-4 pb-2">Search: {q}</h3>
      <Movies movies={search.results} />
    </>
  );
}
