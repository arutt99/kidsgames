# kidsgames

Games for kids. No ads, no accounts, no tracking. Progress is saved on the device.

- **Peachy Salon**: a hair, makeup and dress-up salon with two ways to play. In **Clients**, somebody new walks in each time and asks for a look in words and pictures. In **Free play**, style the salon friends any way you like. There are no timers and no way to lose.
- **Mow & Grow**: mow, trim, edge, blow leaves, plant seeds and water in eight yards. Seeds are grown by the next visit, surprises hide in the tall grass, and coins buy mowers, drivers and yard decorations.
- **Peachy Bakery**: make 17 treats, then take a photo, eat them, or serve them to animal customers who order in pictures. Some go in the oven; others are made by hand: flip pancakes, press waffles, roll and cut cookies, knead bread, freeze popsicles, fry funnel cake, curl cinnamon rolls and build a gingerbread house. Hearts open new treats, flavors, shapes, toppings, customers and kitchen tools. There is no way to lose, and a half-made treat is still there next time.
- **Dig & Build**: swipe to drive the machines and swing the crane, and each job gets done when they reach it. For rocks and logs, tap one and the truck goes to it. Twelve sites, from a fire station and a barn to a dragon castle, a rocket on the moon and a candy shop, and each goes its own way: knock down an old garage, dig up dinosaur bones, fill a moat, drill holes for stilts. Building a site again follows a different plan. Then decorate the yard and take a victory drive. Stars buy new paint for the machines.
- **Slime Pop!**: pick a base, from classic colors to lava, glow, honey and marshmallow, then fold in stars, boba, cookies and more until they sink in and color the slime. Squish, stretch, twist, stamp, slice and blow bubbles, or use Pick up to lift the whole slime and let it splat. New slimes can be poured and stirred from scratch. Favorites are kept in My slimes, and the slime in the bowl is still there next time.
- **DoodlePop**: 108 coloring pages and blank paper, with fills, markers, crayons, spray, glitter and pattern pens that can stay inside the lines. Every picture saves itself to My Art.
- **Watering Hole**: a card and board game for 2 to 4, against one to three bots (easy, medium or hard), friends sharing the screen, or both. Play one or more cards of the same number to its place around the water, then draw back up to five. Three or more in a pile scare away the closest smaller number, and those cards are yours; mice scare only elephants. The most cards kept wins. A game left halfway is still there next time.
- **Lookout**: a look and find book with 52 busy pictures, from a pirate pier to a moon festival. Match each little clue to its place in the big picture: 8 per page in Explorer, or 10 with smaller clues in Expert. The picture fills the screen: drag to look around, pinch to zoom, or tap Hint for a yellow circle around the right spot. There are no timers and no way to lose, and found clues stay found.
- **Pet Hospital**: a day of care at Pawberry Pet Hospital for 24 pets, from a kitten to a red panda. Each one comes in for a reason, such as a swallowed button, hiccups or a ripped teddy, and the reason decides what happens in the Clinic: slide an X-ray, piece a bone together, mix medicine, blow up a balloon and more. Then there is the Bath, the Kitchen, the Play garden, and the Salon for dressing up and a photo. There are 37 different things to do. Every finished room earns a star, and every three stars open a present: a new pet or something new to wear. A hand shows what to do, and tapping the hint reads it aloud. There are no timers and no way to lose, and each pet's visit is still there next time.

**Play on iPad:** open the web address in Safari, tap Share, then **Add to Home Screen**. It then opens full screen like an app and works offline. A new version downloads in the background and appears the next time it is opened.

| File | What it is |
| --- | --- |
| `index.html` | The page for picking a game |
| `games.js` | The list of games |
| `peachy-salon/`, `mow-and-grow/`, `peachy-bakery/`, `dig-and-build/`, `slime-pop/`, `doodlepop/`, `watering-hole/`, `lookout/`, `pet-hospital/` | One folder per game: `index.html` is the whole game, `cover.jpg` its picture |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icon-*.png` | Home Screen name and icons |

## Adding a game

1. Put it in its own folder as `index.html`, with a 4:3 picture called `cover.jpg`.
2. Add a line for it in `games.js`.
3. Give the game a button that goes back to `../index.html`; there is no browser back button once it is on the Home Screen.

## Adding to Pet Hospital

It is all lists in the script of `pet-hospital/index.html`, and a comment above each one says what goes in it.

- **A reason to visit**: a line in `cases` with what to say, a picture, and the activities it takes.
- **An activity**: an entry in `acts`, then its name in `roomActs` for the room it belongs to.
- **A pet**: a `client(...)` line, with a recipe in `breeds` that paints it from one of the first six pets, so it adds no pictures to download. List it in `porch` to be there from the start, or in `gifts` to be a present.
- **Something to wear**: a drawing in `wear`, then its number in `wardrobe`.
