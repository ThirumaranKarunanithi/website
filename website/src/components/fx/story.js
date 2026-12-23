// One entrepreneur's day, dawn to night: the chapter for each section of the page.
import dawn from '../../assets/story/krishna-dawn.webp';
import morning from '../../assets/story/morning.webp';
import noon from '../../assets/story/noon.webp';
import afternoon from '../../assets/story/afternoon.webp';
import sunset from '../../assets/story/sunset.webp';
import night from '../../assets/story/night.webp';
import growth from '../../assets/story/growth.webp';
import partner from '../../assets/story/partner.webp';

export const STORY = {
  hero:      { mood: 'dawn',      scene: dawn,      focus: '50% 0%', strength: 0.72, flare: true, chapter: { time: '6:00 AM', hour: 6.2, title: 'The shutter goes up' } },
  business:  { mood: 'morning',   scene: morning,   focus: '50% 40%', strength: 0.4,  chapter: { time: '9:30 AM', hour: 9.5, title: 'Customers at the counter' } },
  suite:     { mood: 'noon',      scene: noon,      focus: '50% 35%', strength: 0.38, chapter: { time: '12:30 PM', hour: 12.5, title: 'Your team runs every department' } },
  products:  { mood: 'afternoon', scene: afternoon, focus: '50% 50%', strength: 0.36, chapter: { time: '3:00 PM', hour: 15, title: 'One tool for every job' } },
  pricing:   { mood: 'sunset',    scene: sunset,    focus: '45% 50%', strength: 0.42, chapter: { time: '6:30 PM', hour: 18.3, title: 'Close the day, count the profit' } },
  vision:    { mood: 'dusk',      scene: night,     focus: '50% 50%', strength: 0.42, chapter: { time: '8:30 PM', hour: 20.5, title: 'Plan tomorrow from home' } },
  growth:    { mood: 'growth',    scene: growth,    focus: '50% 50%', strength: 0.5,  chapter: { time: 'Next year', hour: 7, title: 'One shop becomes many branches' } },
  contact:   { mood: 'partner',   scene: partner,   focus: '50% 40%', strength: 0.4,  chapter: { time: 'Today', hour: 10.5, title: 'Start your story with us' } },
};
