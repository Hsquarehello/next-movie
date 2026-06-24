import Movies from "../../../components/Movies";
import type { MovieResponse} from "../../../../lib/types";

const token = process.env.TMDB_TOKEN;

type GenrePageParams = {
  name: string;
  id: string;
};

async function fetchMovies(id: number): Promise<MovieResponse> {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?with_genres=${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return await res.json();
}

export default async function Home({ params }: { params: Promise<GenrePageParams> }) {
  const { id, name } = await params;
  const byGenres = await fetchMovies(parseInt(id, 10));
  console.log({ id, name });

  return (
    <>
      <h3 className="font-bold border-b mb-4 pb-2">{name}</h3>
      <Movies movies={byGenres.results} />
    </>
  );
}
