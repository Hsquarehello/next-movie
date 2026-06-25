import { CastType, MovieType } from "@/lib/types";

const token = process.env.TMDB_TOKEN;

async function fetchCasts(id: number | string): Promise<CastType[]> {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  console.log("Casts", data);
  return data.cast as CastType[];
}

export default async function Persons({ movie }: { movie: MovieType }) {
  const casts = await fetchCasts(movie.id);
  const profile = "https://image.tmdb.org/t/p/w185";

  return (
    <div className="flex gap-4 flex-row flex-wrap">
      {casts.map((cast) => (
        <div
          key={cast.credit_id}
          className="w-45 bg-gray-100 text-center flex flex-col justify-between overflow-hidden rounded-md">
          {cast.profile_path ? (
            <img
              src={profile + cast.profile_path}
              alt={cast.name}
              className="h-67.5 w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-67.5 w-full bg-slate-200" />
          )}
          <div className="p-2">
            <div className="text-sm font-medium">{cast.name}</div>
            <div className="text-xs text-gray-500 truncate">
              {cast.character}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
