/** Profile pictures are small square JPEGs kept in profiles.avatar as a data URL. Any other value means "no picture". */
export const AVATAR_SIZE = 256;
/** Longest data URL we accept (about 45 KB of image). */
export const AVATAR_MAX_LENGTH = 60_000;
/** What the column holds when there is no picture (its database default). */
export const NO_AVATAR = "cat";

/** True for a JPEG data URL of an acceptable size. "/9j/" is how every JPEG starts in base64. */
export function isAvatar(value: unknown): value is string {
  return typeof value === "string" && value.length <= AVATAR_MAX_LENGTH && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(value);
}
