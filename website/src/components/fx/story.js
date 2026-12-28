// One entrepreneur's day, dawn to night: the chapter for each section of the page.
import { room } from '../../journey/rooms';

// each chapter is a room of the house (Magizhchi-Site-Studio); `dark` rooms carry cream words
const hall = (name) => { const r = room(name); return { scene: r.wide, sceneSet: r.wideSet }; };

export const STORY = {
  hero:      { mood: 'dawn',      ...hall('gate'), dark: true, focus: '100% 50%', strength: 1, chapter: { time: '6:00 AM', hour: 6.2, title: 'The shutter goes up' } },
  business:  { mood: 'morning',   ...hall('bill'), dark: true, focus: '72% 56%', strength: 0.9, chapter: { time: '9:30 AM', hour: 9.5, title: 'Customers at the counter' } },
  suite:     { mood: 'noon',      ...hall('street'), focus: '50% 50%', strength: 0.8, chapter: { time: '12:30 PM', hour: 12.5, title: 'Your team runs every department' } },
  products:  { mood: 'afternoon', ...hall('hotel'), dark: true, focus: '72% 56%', strength: 0.9, chapter: { time: '3:00 PM', hour: 15, title: 'One tool for every job' } },
  pricing:   { mood: 'sunset',    ...hall('pawn'), dark: true, focus: '72% 56%', strength: 0.9, chapter: { time: '6:30 PM', hour: 18.3, title: 'Close the day, count the profit' } },
  vision:    { mood: 'dusk',      ...hall('academy'), dark: true, focus: '72% 56%', strength: 0.9, chapter: { time: '8:30 PM', hour: 20.5, title: 'Plan tomorrow from home' } },
  growth:    { mood: 'growth',    ...hall('end'), dark: true, focus: '72% 56%', strength: 0.95,  chapter: { time: 'Next year', hour: 7, title: 'One shop becomes many branches' } },
  contact:   { mood: 'partner',   ...hall('msg'), dark: true, focus: '72% 56%', strength: 0.9,  chapter: { time: 'Today', hour: 10.5, title: 'Start your story with us' } },
};
