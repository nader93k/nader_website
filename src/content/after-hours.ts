import odyssey from '../assets/after-hours/odyssey.jpg';
import space from '../assets/after-hours/space.jpg';
import robocop from '../assets/after-hours/robocop.jpg';
import br2049 from '../assets/after-hours/br2049.jpg';
import dune from '../assets/after-hours/dune.jpg';
import mirror from '../assets/after-hours/mirror.jpg';
import elden from '../assets/after-hours/elden.jpg';
import resident from '../assets/after-hours/resident.jpg';
import reddead from '../assets/after-hours/reddead.jpg';
import ocarina from '../assets/after-hours/ocarina.png';
import lastOfUs from '../assets/after-hours/the-last-of-us-part-ii-remastered.jpg';
import max from '../assets/after-hours/max.jpg';
import igi from '../assets/after-hours/igi.jpg';
import rome from '../assets/after-hours/rome.jpg';
import stronghold from '../assets/after-hours/stronghold.jpg';
import sunset from '../assets/after-hours/sunset.jpg';
import tekken5 from '../assets/after-hours/tekken5.jpg';
import black from '../assets/after-hours/black.jpg';
import gow from '../assets/after-hours/gow.jpg';
import doom from '../assets/after-hours/doom.jpg';
import genesis from '../assets/after-hours/genesis.png';
import ps1 from '../assets/after-hours/ps1.png';
import ps2 from '../assets/after-hours/ps2.png';
import ps5 from '../assets/after-hours/ps5.png';
import switch2 from '../assets/after-hours/switch.png';
import sydney from '../assets/after-hours/megadeth-sydney.jpeg';
import bigL from '../assets/after-hours/bigl.jpg';
import meshuggah from '../assets/after-hours/meshuggah.jpg';
import satyricon from '../assets/after-hours/satyricon.jpg';
import chopin from '../assets/after-hours/chopin.jpg';

export const intro = "Outside research and technology, I'm passionate about cinema, video games and music. I particularly enjoy immersive worlds, challenging gameplay, philosophical science fiction and the energy of live music.";

export const feature = {
  title: '2001: A Space Odyssey', year: 1968, director: 'Stanley Kubrick',
  poster: odyssey, alt: 'A spacecraft approaches a wheel-shaped station above Earth.',
  backdrop: space, imdb: 'tt0062622',
  description: 'When HAL 9000, the ship’s computer, pleads for his life, the calmest voice on board starts to sound afraid. What would convince us that a machine could feel fear?',
};

export const films = [
  {
    approved: true, title: 'RoboCop', year: 1987, director: 'Paul Verhoeven',
    poster: robocop, alt: 'RoboCop steps out of a police car under flashing lights.',
    description: 'A company rebuilds a police officer and claims him as its property. His memories of a family keep breaking through.',
  },
  {
    approved: true, title: 'Blade Runner 2049', year: 2017, director: 'Denis Villeneuve',
    poster: br2049, position: '50% 60%', alt: 'K and Deckard against orange and blue cityscapes.',
    description: 'K knows his childhood memories were implanted. One small wooden horse gives him reason to doubt that.',
  },
  {
    approved: true, title: 'Dune, Parts 1–3', year: '2021–2026', director: 'Denis Villeneuve',
    poster: dune, alt: 'Paul Atreides and his family above the dunes of Arrakis.',
    description: 'Paul Atreides rises from exile to rule an empire. On Arrakis, the people who put their faith in him live with the consequences.',
  },
  {
    approved: true, title: 'Black Mirror', year: 2011, creator: 'Charlie Brooker',
    poster: mirror, alt: 'A distorted face in the blue static of a screen.',
    description: 'An anthology about familiar impulses and unfamiliar technology. What if you could replay every conversation you’ve ever had?',
  },
  {
    approved: false, title: 'Blade Runner', year: 1982, director: 'Ridley Scott',
    poster: 'https://image.tmdb.org/t/p/w500/63N9uy8nd9j7Eog2axPQ8lbr3Wj.jpg',
    alt: 'Deckard and Rachael above the lights of Los Angeles.',
    description: 'If someone else put your memories there, would the feelings they stir still be yours?',
  },
  {
    approved: false, title: 'Interstellar', year: 2014, director: 'Christopher Nolan',
    poster: 'https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg',
    alt: 'An astronaut wades through shallow water towards a spacecraft.',
    description: 'A father leaves Earth to secure a future for his children. Gravity changes how much of that future they can share.',
  },
  {
    approved: false, title: 'The Matrix', year: 1999, director: 'Lana and Lilly Wachowski',
    poster: 'https://image.tmdb.org/t/p/w500/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg',
    alt: 'Neo and his companions against a curtain of green code.',
    description: 'Neo has to decide what freedom is worth when a machine can simulate everything he knows.',
  },
  {
    approved: false, title: 'Stalker', year: 1979, director: 'Andrei Tarkovsky',
    poster: 'https://image.tmdb.org/t/p/w500/1qhOyf5C4s9ZdvY8d5JDx9DFMeT.jpg',
    alt: 'A solitary figure stands among dunes inside a ruined building.',
    description: 'Three travellers approach a room said to grant their deepest wishes. The risk is finding out what they truly want.',
  },
  {
    approved: false, title: 'Solaris', year: 1972, director: 'Andrei Tarkovsky',
    poster: 'https://image.tmdb.org/t/p/w500/pgqj7QoBPWFLLKtLEpPmFYFRMgB.jpg',
    alt: 'A figure suspended over a blue wave on the illustrated Solaris poster.',
    description: 'A distant planet gives physical form to a man’s memories, bringing him face to face with his grief.',
  },
  {
    approved: false, title: 'Ex Machina', year: 2014, director: 'Alex Garland',
    poster: 'https://image.tmdb.org/t/p/w500/dmJW8IAKHKxFNiUnoDR7JfsK7Rp.jpg',
    alt: 'Ava looks over her shoulder, revealing her mechanical frame.',
    description: 'A programmer tests whether Ava is conscious. She has her own reasons to study him just as closely.',
  },
  {
    approved: false, title: 'Arrival', year: 2016, director: 'Denis Villeneuve',
    poster: 'https://image.tmdb.org/t/p/w500/pEzNVQfdzYDzVK0XqxERIw2x2se.jpg',
    alt: 'Two researchers framed by the curved sides of an alien craft.',
    description: 'Learning an alien language changes how a linguist experiences time and how she sees the choices ahead of her.',
  },
];

export const gamingIntro = 'I love the challenge of a Soulslike boss fight and the tension of survival horror. I also keep coming back to retro games and strategy games, where I can lose hours building a castle or planning a campaign.';

export const games = [
  {
    title: 'Elden Ring', image: elden, alt: 'A lone warrior kneels beneath a glowing golden rune.',
    description: 'A distant tower or a path down a cliff can turn a short detour into hours of exploration.',
  },
  {
    title: 'Red Dead Redemption 2', image: reddead, alt: 'Arthur Morgan above a line of riders against a red sky.',
    description: 'Arthur Morgan’s loyalties unravel as the American frontier closes in around his gang.',
  },
  {
    title: 'Resident Evil series', image: resident, alt: 'Leon and Claire facing zombies in Resident Evil 2.',
    description: 'A locked door, a handful of bullets and the sound of footsteps somewhere down the hall.',
  },
  {
    title: 'The Legend of Zelda: Ocarina of Time', image: ocarina, alt: 'Young Link playing the blue ocarina in the Nintendo Switch 2 remake.',
    description: 'In the Nintendo Switch 2 remake, a few notes can call a horse, change the weather or open a path through time.',
  },
  {
    title: 'The Last of Us Part II Remastered', image: lastOfUs, position: 'left', alt: 'Ellie above Abby and the flooded streets of Seattle on the Part II Remastered cover.',
    description: 'Ellie and Abby cross paths in Seattle. Playing both sides of their conflict changes what revenge looks like.',
  },
  {
    title: 'Max Payne', image: max, alt: 'Max Payne holding a pistol in front of a brick wall.',
    description: 'A snowstorm swallows New York as Max dives through gunfights in slow motion.',
  },
  {
    title: 'Project I.G.I.', image: igi, position: 'right', alt: 'David Jones looking through the scope of a rifle.',
    description: 'From a hillside above an enemy base, a pair of binoculars can be as useful as a rifle.',
  },
  {
    title: 'Rome: Total War', image: rome, alt: 'A Roman commander above ranks of legionaries.',
    description: 'Plan a campaign across the ancient world, then take command on the battlefield in real time.',
  },
  {
    title: 'Stronghold', image: stronghold, alt: 'An army laying siege to a stone castle.',
    description: 'Even the thickest walls won’t save a castle if the granary runs empty during a siege.',
  },
  {
    title: 'Sunset Riders', image: sunset, alt: 'Four bounty hunters galloping on horseback.',
    description: 'A Wild West arcade chase across rooftops, moving trains and the backs of stampeding cattle.',
  },
  {
    title: 'Tekken 5', image: tekken5, alt: 'Jin Kazama and other fighters against a fiery background.',
    description: 'The PS2 fighter where a well-timed sidestep can turn a missed punch into a full combo.',
  },
  {
    title: 'BLACK', image: black, position: 'left', alt: 'A bullet tearing through a pane of glass.',
    description: 'Gunfire tears through doors and walls, changing the shape of a firefight in seconds.',
  },
  {
    title: 'God of War I & II', image: gow, position: 'right', alt: 'Kratos holding his chained blades above a Greek city.',
    description: 'In the first two PS2 games, Kratos takes on Ares, then seeks the Sisters of Fate to undo a betrayal by Zeus.',
  },
  {
    title: 'DOOM Eternal', image: doom, alt: 'The Doom Slayer surrounded by demons in a sea of fire.',
    description: 'Each fight has its own rhythm. Keep moving and switch weapons to turn enemies into health, armour and ammunition.',
  },
];

export const consoles = [
  {
    name: 'Sega Genesis / Mega Drive', image: genesis, alt: 'Black Sega Genesis with a wired three-button controller.',
    source: 'Sega-Genesis-Mod1-Set.png', author: 'Evan-Amos',
  },
  {
    name: 'Sony PlayStation (PS1)', image: ps1, alt: 'Original grey PlayStation and DualShock controller.',
    source: 'PlayStation-with-DualShock.png', author: 'Evan-Amos',
  },
  {
    name: 'Sony PlayStation 2 (PS2)', image: ps2, alt: 'Black PlayStation 2 standing on its blue base with a controller.',
    source: 'PS2-Fat-Console-Set.png', author: 'Evan-Amos',
  },
  {
    name: 'Sony PlayStation 5 (PS5)', image: ps5, alt: 'White PlayStation 5 with a DualSense controller.',
    source: 'PlayStation_5_and_DualSense_with_transparent_background.png', author: 'Osh33m and Soberian', licence: 'by-sa/4.0',
  },
  {
    name: 'Nintendo Switch 2', image: switch2, alt: 'Nintendo Switch 2 in its dock with the Joy-Con 2 grip.',
    source: 'Nintendo_Switch_2-Spieleequipment_20250605.png', author: 'PantheraLeo1359531', licence: 'by/4.0',
  },
];

export const spotifyProfile = 'https://open.spotify.com/user/1299234647';

export const artists = [
  {
    name: 'Megadeth', playlist: '',
    description: 'Megadeth are one of my favourite thrash metal bands. In November 2026, I was in the crowd in Sydney when they played with Iron Maiden.',
    image: sydney,
    alt: 'Megadeth on stage in Sydney, with the crowd silhouetted against the lights beneath the band’s logo.',
    photographer: 'Cameron Nunez',
  },
  {
    name: 'Big L', playlist: '',
    description: 'A Harlem rapper known for his sharp wordplay and punchlines.',
    image: bigL, zoom: 1.6, alt: 'Black-and-white mural of Big L wearing glasses on a brick wall in Harlem.',
    source: 'Studying_the_history_of_%22Big_L%22_the_legendary_rapper_from_Harlem.jpg',
    author: 'Michael Dale Alston', licence: 'by-sa/4.0',
  },
  {
    name: 'Meshuggah', playlist: '',
    description: 'The drums keep a steady pulse while the guitar riffs seem to slip in and out of step.',
    image: meshuggah, alt: 'Meshuggah guitarist Fredrik Thordendal silhouetted against red stage lights.',
    source: 'Meshuggah_2016_Bandmember_Fredrik_Thordendal_2.jpg',
    author: 'Edvard Hansson', licence: 'by-sa/4.0',
  },
  {
    name: 'Satyricon', playlist: '',
    description: 'A guitar riff repeats over a steady beat, building tension until the drums break into a sprint.',
    image: satyricon, position: 'top',
    alt: 'Satyr raises both hands above a trident microphone stand in blue stage fog in Madrid.',
    source: 'Satyr.jpg', author: 'dr_zoidberg', licence: 'by-sa/2.0',
  },
  {
    name: 'Frédéric Chopin', playlist: '',
    description: 'In the nocturnes, the left hand keeps time while the melody lingers over a note, then catches up.',
    image: chopin, alt: 'Eugène Delacroix’s portrait of Frédéric Chopin in a dark coat.',
    source: 'Eugène_Delacroix_-_Frédéric_Chopin_-_WGA06194.jpg', author: 'Eugène Delacroix',
  },
];
