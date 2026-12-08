// @vitest-environment node
import { afterEach, describe, expect, test, vi } from "vitest";
import { GET } from "./route";

const JPEG_BYTES = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
const LIGHT_PHOTO_ID = "15_44vrFtiKA9kalid4oh_HGhMjnTItMY";
const DARK_PHOTO_ID = "1odws1pYpaduONY9zt1ii4DUrEl-B6tXV";

const get = (query = "") => GET(new Request(`http://localhost/api/profile-photo${query}`));

const stubDrive = (response: Response) => {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

const jpeg = () => new Response(JPEG_BYTES, { headers: { "Content-Type": "image/jpeg" } });

describe("GET /api/profile-photo", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  test("serves the Drive image with its type and a day of CDN caching", async () => {
    stubDrive(jpeg());

    const response = await get("?theme=light");

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("image/jpeg");
    expect(response.headers.get("Cache-Control")).toContain("s-maxage=86400");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(JPEG_BYTES);
  });

  test.each([
    ["?theme=light", LIGHT_PHOTO_ID],
    ["?theme=dark", DARK_PHOTO_ID],
    ["", LIGHT_PHOTO_ID],
  ])("%s fetches the matching Drive photo", async (query, photoId) => {
    const fetchMock = stubDrive(jpeg());

    await get(query);

    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining(photoId), expect.anything());
  });

  test("returns 400 without calling Drive for an unknown theme", async () => {
    const fetchMock = stubDrive(jpeg());

    const response = await get("?theme=blue");

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("returns 502 and is never cached when Drive answers with a sign-in page", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    stubDrive(new Response("<!doctype html><title>Sign in</title>", { headers: { "Content-Type": "text/html" } }));

    const response = await get();

    expect(response.status).toBe(502);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  test("returns 502 and is never cached when Drive answers with an error status", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    stubDrive(new Response("Not found", { status: 404 }));

    const response = await get();

    expect(response.status).toBe(502);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  test("returns 502 and is never cached when Drive cannot be reached", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));

    const response = await get();

    expect(response.status).toBe(502);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });
});
