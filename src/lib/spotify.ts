import SpotifyWebApi from 'spotify-web-api-node';

const spotifyClientId = process.env.SPOTIFY_CLIENT_ID;
const spotifyClientSecret = process.env.SPOTIFY_CLIENT_SECRET;

if (!spotifyClientId || !spotifyClientSecret) {
  console.warn(
    'Missing Spotify client credentials. Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in your environment.'
  );
}

export const SPOTIFY_SCOPES = [
  'user-read-email',
  'user-read-private',
  'user-read-playback-position',
  'user-read-recently-played',
  'user-top-read',
  'user-library-read',
];

export function getSpotifyApi(accessToken?: string, refreshToken?: string) {
  const spotifyApi = new SpotifyWebApi({
    clientId: spotifyClientId,
    clientSecret: spotifyClientSecret,
    redirectUri: `${
      process.env.NEXTAUTH_URL ?? 'http://127.0.0.1:3000'
    }/api/auth/callback/spotify`,
  });

  if (accessToken) {
    spotifyApi.setAccessToken(accessToken);
  }

  if (refreshToken) {
    spotifyApi.setRefreshToken(refreshToken);
  }

  return spotifyApi;
}

export async function getUserSavedTracks(
  accessToken: string | undefined,
  { limit = 20 }: { limit?: number } = {}
) {
  if (!accessToken) {
    throw new Error('Missing access token when fetching liked tracks.');
  }

  const spotifyApi = getSpotifyApi(accessToken);
  const { body } = await spotifyApi.getMySavedTracks({ limit });

  return body.items.map((item) => ({
    id: item.track.id,
    name: item.track.name,
    album: item.track.album.name,
    artists: item.track.artists.map((artist) => artist.name).join(', '),
    previewUrl: item.track.preview_url,
    addedAt: item.added_at,
    externalUrl: item.track.external_urls.spotify,
  }));
}

export async function getUserTopArtists(
  accessToken: string | undefined,
  { limit = 20 }: { limit?: number } = {}
) {
  if (!accessToken) {
    throw new Error('Missing access token when fetching liked tracks.');
  }

  const spotifyApi = getSpotifyApi(accessToken);
  const { body } = await spotifyApi.getMyTopArtists({ limit });

  return body.items.map((item) => ({
    id: item.id,
    name: item.name,
    genre: item.genres[0],
  }));
}

export async function getUser(accessToken: string | undefined) {
  if (!accessToken) {
    throw new Error('Missing access token when fetching liked tracks.');
  }

  const spotifyApi = getSpotifyApi(accessToken);
  const { body } = await spotifyApi.getMe();
  return body;
}
