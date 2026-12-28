// The house of the story: every room is modelled, lit and graded in Magizhchi-Site-Studio and comes here in sizes up to 4K.
const files = import.meta.glob('../assets/rooms/*.webp', { eager: true, query: '?url', import: 'default' });
const url = (n) => files[`../assets/rooms/${n}.webp`];
const set = (name, widths) => widths.map((w) => [url(`${name}-${w}`), w]).filter(([u]) => u).map(([u, w]) => `${u} ${w}w`).join(', ');

/** A room's wide picture, its tall one for phones, and its depth map for the moving camera. */
export const room = (name) => ({
  name,
  wide: url(`${name}-wide-1920`), wideSet: set(`${name}-wide`, [1280, 1920, 2880, 3840]),
  tall: url(`${name}-tall-780`), tallSet: set(`${name}-tall`, [780, 1500]),
  small: url(`${name}-wide-1280`), depth: url(`${name}-wide-depth`),
});
/** The opening's three pieces: the shop at dawn, the same shop before it, and its shutter. */
export const opening = { dawn: set('shop-dawn', [1536, 2560, 3840]), night: set('shop-night', [1536, 2560, 3840]), roll: set('shop-roll', [800, 1400, 2000]) };
const reels = import.meta.glob('../assets/film/*', { eager: true, query: '?url', import: 'default' });
/** The opening film in one of its three shapes, in the size this screen needs, with its first frame. */
export const reel = (cut) => {
  const f = (n) => reels[`../assets/film/${n}`], small = cut === 'wide' && window.innerWidth * window.devicePixelRatio <= 1700;
  return { src: f(`${cut}${small ? '-1600' : ''}.mp4`), first: f(`${cut}.webp`) };
};
/** The doorway of the full website's first screen, by itself, for narrow windows. */
export const doorway = { src: url('gate-door-900'), srcSet: set('gate-door', [900, 1600, 2240]) };
/** A department's portrait, for its shop window on the street. */
export const portrait = (name) => ({ src: url(`${name}-tall-640`), srcSet: set(`${name}-tall`, [640, 1280]) });
/** The same upright picture for a card, whichever sizes the room was kept in; undefined when there is no such room. */
export const upright = (name) => ({ src: url(`${name}-tall-640`) || url(`${name}-tall-780`), srcSet: set(`${name}-tall`, [640, 780, 1280, 1500]) || undefined });
