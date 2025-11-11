import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { SignInButton, SignOutButton } from '@/components/auth-buttons';
import { getUser, getUserSavedTracks, getUserTopArtists } from '@/lib/spotify';

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const me = session?.accessToken
    ? await getUser(session.accessToken).catch((error) => {
        console.error('Failed to load liked tracks', error);
        return null;
      })
    : null;
  const likedTracks = session?.accessToken
    ? await getUserSavedTracks(session.accessToken, { limit: 50 }).catch(
        (error) => {
          console.error('Failed to load liked tracks', error);
          return null;
        }
      )
    : null;
  const topArtists = session?.accessToken
    ? await getUserTopArtists(session.accessToken).catch((error) => {
        console.error('Failed to load liked tracks', error);
        return null;
      })
    : null;

  console.log('MIAH LIKED TRACKS', likedTracks);

  console.log('MIAH MEEE', me);

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          Next.js + Spotify Auth
        </h1>
        <p className="text-lg text-slate-300">
          Authenticate with your Spotify account via NextAuth.js and explore the
          Spotify Web API.
        </p>
      </div>

      <div className="w-full max-w-lg rounded-xl border border-slate-700 bg-slate-800/60 p-8 shadow-lg">
        {session ? (
          <div className="space-y-4">
            <p className="text-left text-sm uppercase text-slate-400">
              Signed in
            </p>
            <div className="rounded-lg bg-slate-900/70 p-4 text-left">
              <p className="font-medium">
                {me?.display_name ?? 'Spotify User'}
              </p>
              {session.user?.email ? (
                <p className="text-sm text-slate-400">{session.user.email}</p>
              ) : null}
            </div>

            <SignOutButton className="w-full rounded-md bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-300" />

            <div className="rounded-lg bg-slate-900/70 p-4 text-left text-sm text-slate-300">
              <p className="font-semibold text-slate-200">Session details</p>
              <div>
                <p>Access token:</p>
                <p className="mt-1 break-all text-xs text-emerald-300">
                  {session.accessToken ?? 'Unavailable'}
                </p>
              </div>
              {session.error ? (
                <p className="mt-2 text-xs text-red-400">
                  Token refresh error: {session.error}
                </p>
              ) : null}
            </div>
            <div className="flex flex-row gap-4">
              <div className="space-y-3 rounded-lg bg-slate-900/70 p-4 text-left text-sm text-slate-300 w-1/2">
                <p className="font-semibold text-slate-200">
                  Recently liked tracks
                </p>
                {likedTracks === null ? (
                  <p className="text-xs text-red-400">
                    Unable to fetch liked tracks. Ensure the `user-library-read`
                    scope is granted.
                  </p>
                ) : likedTracks.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No saved tracks found.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {likedTracks.map((track) => (
                      <li
                        key={track.id}
                        className="rounded-md bg-slate-800/60 px-3 py-2"
                      >
                        <p className="text-sm font-medium text-slate-100">
                          {track.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {track.artists}
                        </p>
                        <p className="text-xs text-slate-500">{track.album}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="space-y-3 rounded-lg bg-slate-900/70 p-4 text-left text-sm text-slate-300 w-1/2">
                <p className="font-semibold text-slate-200">
                  Recent Top Artists
                </p>
                {topArtists === null ? (
                  <p className="text-xs text-red-400">
                    Unable to fetch liked tracks. Ensure the `user-library-read`
                    scope is granted.
                  </p>
                ) : topArtists.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No saved tracks found.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {topArtists.map((artist) => (
                      <li
                        key={artist.id}
                        className="rounded-md bg-slate-800/60 px-3 py-2"
                      >
                        <p className="text-sm font-medium text-slate-100">
                          {artist.name}
                        </p>
                        <p className="text-xs text-slate-500">{artist.genre}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-left text-sm uppercase text-slate-400">
              Get started
            </p>
            <SignInButton className="inline-flex w-full items-center justify-center rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
            <p className="text-sm text-slate-400">
              You will be redirected to Spotify to authorize this app. After
              signing in, you&apos;ll be able to view your session details.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
