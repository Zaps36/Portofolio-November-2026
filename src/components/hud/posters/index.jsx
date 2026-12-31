import { BookshelfPoster, LaptopPoster, PinboardPoster } from './StudyPosters';
import { DualMonitorPoster, ToolboxPoster, WhiteboardPoster } from './LabPosters';
import { ProjectorPoster, TimelinePoster, TrophyPoster } from './GalleryPosters';
import { DirectoryPoster, LoungePoster, MailboxPoster } from './LoungePosters';
import { EntryList, Hero, PosterHead } from './shared';

/**
 * Every object gets its own poster: a component (unique visual + interaction)
 * and a color theme.
 *   hero / heroInk : top band colors
 *   paper / ink    : drawer body colors
 *   accent         : stickers & link buttons (accentInk = text on accent)
 *   highlight      : active entry row
 *   number         : big entry index numbers
 *   tag            : tag chip fill
 */
export const POSTERS = {
  bookshelf: {
    Component: BookshelfPoster,
    theme: { hero: '#2B2118', heroInk: '#FFF1DE', paper: '#FFF1DE', ink: '#14110F', accent: '#F2C14E', highlight: '#F2C14E', number: '#BC6C25', tag: '#FFFFFF' },
  },
  laptop: {
    Component: LaptopPoster,
    theme: { hero: '#BC6C25', heroInk: '#FFF1DE', paper: '#F7E7CF', ink: '#14110F', accent: '#A7C4A0', highlight: '#A7C4A0', number: '#BC6C25', tag: '#FFF8EC' },
  },
  pinboard: {
    Component: PinboardPoster,
    theme: { hero: '#A44A3F', heroInk: '#FFF1DE', paper: '#FBEFD9', ink: '#14110F', accent: '#E9C9A6', highlight: '#F6D186', number: '#A44A3F', tag: '#FFFFFF' },
  },
  whiteboard: {
    Component: WhiteboardPoster,
    theme: { hero: '#3D5A80', heroInk: '#F4F7F6', paper: '#EAF2EF', ink: '#14110F', accent: '#F2C14E', highlight: '#B5D6C7', number: '#3D5A80', tag: '#FFFFFF' },
  },
  'dual-monitor': {
    Component: DualMonitorPoster,
    theme: { hero: '#84A59D', heroInk: '#14110F', paper: '#F4F7F6', ink: '#14110F', accent: '#F2C14E', highlight: '#F2C14E', number: '#3D5A80', tag: '#FFFFFF' },
  },
  toolbox: {
    Component: ToolboxPoster,
    theme: { hero: '#C8553D', heroInk: '#FFF4EC', paper: '#F4ECE0', ink: '#14110F', accent: '#3D5A80', accentInk: '#F4F7F6', highlight: '#E8C07D', number: '#C8553D', tag: '#FFFFFF' },
  },
  'trophy-cabinet': {
    Component: TrophyPoster,
    theme: { hero: '#22223B', heroInk: '#F2E9E4', paper: '#FFF8E6', ink: '#14110F', accent: '#D4AF37', highlight: '#F2E3A6', number: '#B8921F', tag: '#FFFFFF' },
  },
  projector: {
    Component: ProjectorPoster,
    theme: { hero: '#4A4E69', heroInk: '#F2E9E4', paper: '#F2E9E4', ink: '#14110F', accent: '#D4AF37', highlight: '#E8D9A8', number: '#22223B', tag: '#FFFFFF' },
  },
  timeline: {
    Component: TimelinePoster,
    theme: { hero: '#22223B', heroInk: '#F2E9E4', paper: '#F7EFE9', ink: '#14110F', accent: '#C9ADA7', highlight: '#D4AF37', number: '#9A8C98', tag: '#FFFFFF' },
  },
  'lounge-set': {
    Component: LoungePoster,
    theme: { hero: '#1D3557', heroInk: '#EDF6F9', paper: '#FDF1EC', ink: '#14110F', accent: '#E07A5F', highlight: '#F6D186', number: '#E07A5F', tag: '#FFFFFF' },
  },
  mailbox: {
    Component: MailboxPoster,
    theme: { hero: '#A8DADC', heroInk: '#14110F', paper: '#EDF6F9', ink: '#14110F', accent: '#E07A5F', highlight: '#F6D186', number: '#1D3557', tag: '#FFFFFF' },
  },
  directory: {
    Component: DirectoryPoster,
    theme: { hero: '#F6D186', heroInk: '#14110F', paper: '#FDF6E3', ink: '#14110F', accent: '#1D3557', accentInk: '#F6D186', highlight: '#A8DADC', number: '#E07A5F', tag: '#FFFFFF' },
  },
};

/** Used for any object id without a dedicated poster (e.g. ones you add later). */
function DefaultPoster({ item, theme, isKey }) {
  return (
    <>
      <Hero bg={theme.hero} fg={theme.heroInk} label={item.label}>
        <p className="px-5 pb-6 pt-3 font-display text-[64px] uppercase leading-[0.85] sm:px-7">{item.label}</p>
      </Hero>
      <div className="px-5 pb-14 sm:px-7">
        <PosterHead item={item} theme={theme} isKey={isKey} />
        <EntryList entries={item.entries} theme={theme} />
      </div>
    </>
  );
}

const DEFAULT_THEME = { hero: '#14110F', heroInk: '#F2C14E', paper: '#FFF1DE', ink: '#14110F', accent: '#F2C14E', highlight: '#F2C14E', number: '#14110F', tag: '#FFFFFF' };

export function getPoster(id) {
  return POSTERS[id] ?? { Component: DefaultPoster, theme: DEFAULT_THEME };
}
