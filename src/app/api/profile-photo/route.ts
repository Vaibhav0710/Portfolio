import { isTheme, type Theme } from "@/lib/theme";

// Serves the profile photo from Google Drive through this domain (avoids Drive's hotlink and cookie issues).
// Both files must be shared as "Anyone with the link"; when one is not, Google answers with a sign-in page.
// ?theme=light (the default) is the light-background photo, ?theme=dark the black-and-white one for the dark theme.
const PHOTO_URLS: Record<Theme, string> = {
  light: "https://lh3.googleusercontent.com/d/15_44vrFtiKA9kalid4oh_HGhMjnTItMY",
  dark: "https://lh3.googleusercontent.com/d/1odws1pYpaduONY9zt1ii4DUrEl-B6tXV",
};
const DEFAULT_THEME: Theme = "light";

// Only a real image is cached (by the CDN, for a day). Next's own caches are skipped on purpose: they would keep a
// bad answer from Drive, such as a sign-in page, as "the photo" for a whole day.
const IMAGE_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400";

const failure = (status: number, message: string) =>
  new Response(message, { status, headers: { "Cache-Control": "no-store" } });

const fetchPhoto = async (theme: Theme) => {
  try {
    const response = await fetch(PHOTO_URLS[theme], { cache: "no-store" });
    const contentType = response.headers.get("content-type") ?? "";

    if (!response.ok || !contentType.startsWith("image/")) {
      console.error(`Profile photo (${theme}) source answered ${response.status} with content type "${contentType}"`);
      return failure(502, "Profile photo unavailable");
    }

    return new Response(await response.arrayBuffer(), {
      headers: { "Content-Type": contentType, "Cache-Control": IMAGE_CACHE_CONTROL },
    });
  } catch (error) {
    console.error(`Profile photo (${theme}) proxy error:`, error);
    return failure(502, "Profile photo unavailable");
  }
};

export async function GET(request: Request) {
  const theme = new URL(request.url).searchParams.get("theme") ?? DEFAULT_THEME;

  if (!isTheme(theme)) return failure(400, 'theme must be "light" or "dark"');

  return fetchPhoto(theme);
}
