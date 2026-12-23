# Rizaabiii's World --- Chapter 18

## Complete Website Development Blueprint

**Birthday girl:** Rizaabiii\
**Milestone:** 18th birthday\
**Birthday date:** 24 December 2026\
**Creative direction:** Magical fantasy world\
**Personalisation:** Message-led experience --- letters, wishes, secret
notes, playful messages and emotional storytelling\
**Grand finale:** A combined cinematic animated birthday sequence,
heartfelt letter and romantic reveal with music and visual effects\
**Primary palette:** Lavender, lilac, blush pink, pearl white and soft
champagne gold

------------------------------------------------------------------------

# 1. The central concept


Do not build a conventional birthday landing page with a countdown
followed by a stack of cards. Build an explorable digital fantasy world
called **"Rizaabiii's World --- Chapter 18."**

The visitor should feel as if she has stepped into a little universe
made exclusively for her. Every destination, star, butterfly, envelope
and gift should offer a small discovery. The website should have a clear
emotional journey, but exploration should feel playful and surprising.

The experience should communicate:

> "I made a little world for you. Every corner holds a wish, every star
> has a message, and every surprise is here to celebrate you."

The design must be magical and elegant rather than childish. Use fantasy
architecture, glowing pathways, floating islands, enchanted gardens,
moonlit skies, fireflies, butterflies, constellations, ornate gates and
soft magical particles. Keep the visual style consistent throughout.

**Important content direction:** This version is message-led. Do not
depend on personal photographs to make the experience meaningful. Use
carefully written notes, letters, wishes, interactive messages and
symbolic fantasy illustrations. A small optional photo area may exist,
but the website must feel complete without photos.

------------------------------------------------------------------------

# 2. Technology stack

Recommended implementation:

-   **Next.js App Router + TypeScript**
-   **Tailwind CSS** for responsive styling
-   **Framer Motion** for transitions and interactive animation
-   **Lucide React** for interface icons
-   **Canvas Confetti** for celebration effects
-   **Web Audio API** for microphone-based candle blowing
-   **CSS animations / lightweight canvas effects** for fireflies, stars
    and ambient particles
-   **localStorage** for non-sensitive visitor progress and preferences

Use current stable package versions and keep components modular. Avoid
adding a large 3D engine unless the developer can keep it performant on
mobile. A convincing fantasy world can be built with layered
illustrations, gradients, parallax and motion without requiring heavy 3D
rendering.

## Suggested project structure

``` text
rizaabiii-world/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── WorldIntro.tsx
│   ├── PortalGate.tsx
│   ├── WorldMap.tsx
│   ├── FloatingNavigation.tsx
│   ├── CountdownSanctuary.tsx
│   ├── EnchantedGarden.tsx
│   ├── MessageStars.tsx
│   ├── BirthdayPalace.tsx
│   ├── BirthdayCake.tsx
│   ├── GiftUniverse.tsx
│   ├── WishJar.tsx
│   ├── PlayfulPlanet.tsx
│   ├── RelationshipQuiz.tsx
│   ├── CatchTheHearts.tsx
│   ├── MysteryBoxes.tsx
│   ├── TimeCapsule.tsx
│   ├── MusicPlayer.tsx
│   ├── GrandFinale.tsx
│   ├── FinalLetter.tsx
│   └── EffectsLayer.tsx
├── data/
│   └── birthday-world.ts
├── public/
│   ├── images/
│   ├── audio/
│   ├── video/
│   └── fonts/
└── README.md
```

------------------------------------------------------------------------

# 3. Art direction and visual identity

## Colour palette

  Role                          Colour            Hex
  ----------------------------- ----------------- -----------
  Deep night background         Midnight violet   `#171329`
  Secondary night background    Royal plum        `#302044`
  Main lavender                 Dream lavender    `#C7A9F2`
  Soft lilac                    Mist lilac        `#E9DDFB`
  Blush pink                    Rose mist         `#F5C6D9`
  Bright pink accent            Petal pink        `#EFA4C2`
  Pearl highlight               Moon pearl        `#FFF8FF`
  Gold detail                   Champagne gold    `#E5C98B`
  Main text on light surfaces   Deep aubergine    `#392B4A`

Use dark violet and plum for the fantasy night sky, with lavender and
pink illumination. Use pearl white for readable text and gold sparingly
for magical details, borders and highlights. Introduce brighter pastel
areas in the garden and palace so the experience has visual variety.

## Typography

-   Use an elegant display serif for major headings.
-   Use a readable sans-serif for body copy and controls.
-   Use a restrained handwritten/script font for letters, signatures and
    tiny annotations only.
-   Avoid script fonts for long paragraphs.
-   Keep body text large enough to read comfortably on phones.

## Visual motifs

-   A glowing crescent moon.
-   Constellations forming subtle heart shapes.
-   Floating islands and distant fantasy castles.
-   Lavender waterfalls and luminous flowers.
-   Fireflies and tiny drifting stars.
-   Ornate doors, magical keys and sealed envelopes.
-   Butterflies that guide the visitor to hidden interactions.
-   Glowing paths connecting the destinations.

## Animation style

-   Slow, graceful motion rather than constant movement.
-   Soft parallax on large background layers.
-   Floating objects with varied, subtle movement.
-   Particle bursts only for meaningful interactions.
-   Smooth section transitions and gentle camera-like pans.
-   No aggressive flashing, rapid zooming or excessive confetti.
-   Respect `prefers-reduced-motion`; provide a calm static alternative.

------------------------------------------------------------------------

# 4. The visitor journey

The website should work like a small story with destinations, rather
than a conventional long page.

**Journey:**

1.  Discover a sealed magical invitation.
2.  Open the portal into Rizaabiii's World.
3.  See the birthday countdown and Chapter 18 welcome.
4.  Explore the enchanted garden and collect hidden messages.
5.  Visit the birthday palace and blow out the candles.
6.  Open gifts and discover written surprises.
7.  Play the games on the playful planet.
8.  Visit the universe of wishes and reveal eighteen stars.
9.  Unlock the time capsule.
10. Experience the grand finale: cinematic sequence, romantic reveal,
    music and heartfelt letter.

A floating map or navigation button should always allow her to revisit
destinations. Do not force a strict order, except for the final time
capsule / finale unlock if the owner chooses to use it.

------------------------------------------------------------------------

# 5. Opening sequence --- The invitation portal

Create a full-screen scene with a midnight-violet sky, a distant glowing
castle, drifting fireflies and a large ornate portal.

### First screen copy

**Small line:** "A little world has been waiting for you..."

**Main title:** "Rizaabiii"

**Subtitle:** "An invitation to a world made just for you."

**Button:** "Open your world"

### Interaction

1.  The portal glows gently when the pointer approaches or the visitor
    taps it.
2.  On activation, the portal doors slowly open.
3.  A stream of stars and butterflies passes through the opening.
4.  The camera-like transition moves into the fantasy world.
5.  The main world map appears.
6.  A short welcome message is revealed:

> "Welcome, Rizaabiii. Every little corner of this world has something
> waiting for you. Take your time. There are surprises hidden
> everywhere."

Do not autoplay music with sound. Offer a clear music toggle after the
visitor enters.

------------------------------------------------------------------------

# 6. The world map --- destinations to explore

The world map is the main navigation experience. Design it as an
illustrated fantasy landscape with several glowing destinations
connected by a winding path.

Destinations:

-   **The Enchanted Garden** --- hidden messages and written memories.
-   **The Birthday Palace** --- countdown and interactive cake.
-   **The Gift Universe** --- wrapped surprises and letters.
-   **The Playful Planet** --- games and playful challenges.
-   **The Universe of Wishes** --- eighteen stars, eighteen wishes.
-   **The Time Capsule** --- the final secret and grand finale.

Each destination should have: - A clear name. - A short one-line
description. - A distinctive illustration or icon. - A hover/tap
animation. - A visible visited/unvisited state that does not rely on
colour alone.

On mobile, turn the map into a vertical illustrated journey or a
swipeable destination selector. Keep a persistent map button so she can
return to the world map at any time.

Do not make the map visually crowded. Use a few large, beautiful
destinations with plenty of breathing room.

------------------------------------------------------------------------

# 7. The Birthday Sanctuary --- countdown and Chapter 18

Create a peaceful floating island with a castle in the distance, a
glowing clock tower, lavender clouds and a crescent moon.

Display:

**"A new chapter is almost here..."**

A live countdown to **24 December 2026**: - Days - Hours - Minutes -
Seconds

Below it:

**"The 18th chapter begins."**

On 24 December 2026, replace the countdown with:

**"Today, your next beautiful chapter begins. Happy 18th Birthday,
Rizaabiii!"**

After the date, show:

**"Chapter 18 has begun."**

### Date and time handling

-   Use `Asia/Kolkata` as the default birthday time zone, since the
    birthday is being celebrated in India.
-   Target midnight at the start of 24 December 2026 in that time zone.
-   Make the time zone configurable in the content file.
-   Avoid negative countdown values after the target date.
-   Test the transition around midnight and across different visitor
    time zones.

------------------------------------------------------------------------

# 8. The Enchanted Garden --- a world of messages

This is the heart of the message-led personalisation.

Create a magical garden with glowing lavender flowers, a pink waterfall,
floating petals, tiny fireflies and a stone path. Scatter interactive
objects throughout the scene.

### Hidden message interactions

-   **Flowers:** Tapping a flower reveals a short compliment or wish.
-   **Butterflies:** Following or tapping a butterfly reveals a secret
    note.
-   **Fireflies:** Each firefly reveals a tiny one-line message.
-   **Sealed envelopes:** Open to reveal longer letters.
-   **Magic stones:** Reveal playful or encouraging messages.
-   **The wishing tree:** Each glowing leaf contains one message.

Example short messages to customise:

-   "I hope today gives you a hundred reasons to smile."
-   "You deserve all the gentle and beautiful things life can offer."
-   "Never forget how much light you bring into the lives around you."
-   "May this new chapter be kinder, brighter and happier than you
    imagined."
-   "Keep being wonderfully, unapologetically you."

These are starter lines. Replace or personalise them so they sound like
the owner, not generic template text.

### Garden completion moment

When she discovers a chosen number of hidden messages, the wishing tree
lights up and reveals:

**"You found every little note. But there is still so much more waiting
for you..."**

Do not make every hidden object required. The garden should remain
enjoyable even if she misses some secrets.

------------------------------------------------------------------------

# 9. The Birthday Palace --- cake and microphone interaction

Create an elegant fantasy palace ballroom with lavender curtains,
glowing chandeliers, floating ribbons and a central birthday table.

At the centre is a beautiful layered cake: - Lavender and blush-pink
frosting. - Pearl decorations and tiny hearts. - Gold accents. -
Eighteen candles, arranged neatly. - Gentle animated flames.

Display:

**"Make a wish, Rizaabiii..."**

### Candle interaction

Provide two ways to extinguish the candles.

**Option A --- Blow through the microphone**

1.  Display a button: "Blow out the candles".
2.  Explain that the browser will ask for microphone permission.
3.  Request microphone access only after the visitor presses the button.
4.  Use the Web Audio API to analyse incoming audio levels and detect a
    sustained burst of airflow-like noise.
5.  When a blow is detected, extinguish the candle flames with a
    staggered animation.
6.  Trigger a gentle confetti burst and reveal: "Your wish is on its
    way..."

**Option B --- Tap to blow**

Provide a clear alternative button: "Tap to blow out the candles".

This must work even when microphone access is denied, unavailable or
unwanted.

### Microphone privacy and reliability

-   Microphone use requires HTTPS, or localhost during development, and
    explicit browser permission.
-   Never record, upload, store or transmit microphone audio.
-   Stop every media track immediately after the candle interaction
    ends.
-   Stop listening if the visitor leaves the cake scene, navigates away
    or revokes permission.
-   Show a visible listening indicator while the microphone is active.
-   Do not listen in the background.
-   Add sensitivity calibration if the device triggers too easily or not
    easily enough.
-   Explain that microphone detection varies by device and environment.
-   Clean up audio contexts, animation frames and media tracks on
    unmount.

### After the candles go out

Display:

> "Close your eyes for a moment. Make the biggest wish you can imagine.
> You deserve beautiful things."

Then reveal a small button: **"Relight the candles"** so she can replay
the moment.

------------------------------------------------------------------------

# 10. The Gift Universe --- gifts made of words

Create a floating island in space with wrapped gift boxes, glowing
ribbons and a large moon behind them.

Each gift should have a unique visual style and reveal a written
surprise. The gift experience should be message-led rather than
dependent on photographs.

Recommended gifts:

1.  **A letter from me** --- a personal note written in a beautiful
    letter layout.
2.  **A jar of wishes** --- short wishes that appear one by one.
3.  **A little reminder** --- an encouraging message she can revisit.
4.  **A promise card** --- a thoughtful and realistic promise.
5.  **A playlist in a box** --- a music link and a note explaining why
    the songs were chosen.
6.  **The mystery gift** --- a locked envelope that opens after she
    explores other destinations.

### Gift animation

-   Boxes gently float and tilt.
-   On tap, the ribbon loosens and the lid opens.
-   A soft glow and a few particles emerge.
-   The written message appears on a floating card.
-   Include a close button and a way to reopen the gift.

Make all gift text editable in the content configuration file.

------------------------------------------------------------------------

# 11. The Playful Planet --- interactive birthday games

Create a cheerful floating planet with pastel rings, tiny stars,
heart-shaped moons and playful characters. Include at least three games.

## Game 1 --- How well do you know this little world?

A five-question multiple-choice quiz. Questions should be light,
affectionate and based on details the owner supplies.

Possible question categories: - Favourite little things. - Fun
preferences. - Birthday wishes. - Playful "this or that" choices. - A
question about the messages hidden in the world.

Show one question at a time. After each answer, display a playful
response. At the end, show the score with a warm message. Make the
questions and answers editable.

Do not make the quiz test sensitive information or use answers to
embarrass her.

## Game 2 --- Catch the hearts

-   Hearts float across the screen.
-   She taps/clicks them to collect points.
-   Run a short round, such as 20 seconds.
-   Display a score and a playful result.
-   Support touch and mouse.
-   Include pause/restart and a reduced-motion alternative.

## Game 3 --- The three mystery boxes

-   Present three magical boxes.
-   One contains a special message.
-   The others contain funny, sweet or encouraging notes.
-   Shuffle the contents for each replay.
-   Keep the experience fair and friendly.
-   Allow unlimited replay.

Games are optional. Never block access to the letter, cake or finale if
a game is skipped.

------------------------------------------------------------------------

# 12. The Universe of Wishes --- eighteen stars for eighteen years

Create a deep lavender night sky with a glowing crescent moon and a
constellation of eighteen stars.

Heading:

**"Eighteen stars. Eighteen wishes. One beautiful new chapter."**

Each star is clickable. Tapping a star opens a small floating message
card with one wish.

Suggested themes for the eighteen wishes:

1.  Happiness that lasts.
2.  Peace on difficult days.
3.  Confidence in her own choices.
4.  Courage to try new things.
5.  Good health and wellbeing.
6.  Meaningful friendships.
7.  Success in the things she works towards.
8.  Opportunities that excite her.
9.  Laughter in ordinary moments.
10. Strength when life feels uncertain.
11. Freedom to discover who she wants to become.
12. Kindness from the people around her.
13. Beautiful experiences.
14. Dreams that grow into plans.
15. Patience with herself.
16. The confidence to set boundaries.
17. A year filled with reasons to be proud.
18. A future that feels truly hers.

Write each wish as a personal sentence, not simply a label. Keep the
language warm, respectful and optimistic.

### Completion effect

When all eighteen stars have been opened: - The stars connect into a
glowing constellation. - The constellation briefly forms a heart or the
number 18. - A hidden message appears:

**"Eighteen wishes for you. And still, I hope life gives you more than
all of them combined."**

Then reveal the button:

**"Unlock the final chapter"**

------------------------------------------------------------------------

# 13. The Time Capsule --- unlock the grand finale

The time capsule is an ornate floating chest beneath a large glowing
tree. It should feel like the final secret of the world.

Before opening it, show:

**"You have explored the world, found its little secrets and collected
eighteen wishes. There is one last thing I saved for you."**

The chest can unlock after the visitor: - Opens the final gift, or -
Discovers a chosen number of garden messages and stars, or - Simply
presses an accessible "Open my final surprise" button.

Do not create a frustrating lock that prevents her from reaching the
finale. Offer a skip/unlock control.

When opened: 1. The scene darkens gently. 2. A warm light emerges from
the chest. 3. The camera transitions into a starry night. 4. The grand
finale begins.

------------------------------------------------------------------------

# 14. Grand finale --- cinematic video, romantic reveal and heartfelt letter

This is the emotional centrepiece. Combine three experiences into one
carefully paced sequence.

## Part A --- cinematic animated birthday sequence

Create a short, original animated sequence using the fantasy world
assets: - The camera glides over the enchanted world. - The garden
flowers glow. - Butterflies travel towards the castle. - The eighteen
stars light up in the sky. - The birthday palace illuminates. - A
glowing number **18** appears above the castle. - The words **"Happy
18th Birthday, Rizaabiii"** appear.

Use original animation or video assets created for this website. If
using a video file, provide a poster image, captions or text equivalent,
play/pause controls and a fallback if the video cannot load. Do not use
copyrighted music or video without permission.

## Part B --- romantic reveal

After the animation, show a quiet lavender-pink night scene. A glowing
envelope floats into view.

Text:

**"And now, something from my heart..."**

The envelope opens with a gentle paper animation. A romantic message
appears line by line.

Suggested starter copy:

> "If I could give you one thing for this birthday, it would be the
> chance to see yourself through my eyes, even for a moment. Maybe then
> you would understand how special you are. I hope you never forget that
> you deserve happiness, respect, peace and every beautiful opportunity
> waiting ahead of you."

Personalise this with sincere wording that reflects the owner's actual
feelings. Do not invent shared events or promises.

## Part C --- the final heartfelt letter

Display a full-screen letter card with a handwritten-style heading:

**"To my dearest Rizaabiii,"**

Starter letter:

> Today, you step into your eighteenth chapter. A new age, new
> possibilities and so many beautiful pages waiting to be written.
>
> I hope this chapter brings you closer to the person you dream of
> becoming. I hope you find courage when things feel difficult, peace
> when life gets loud, and happiness in even the smallest moments.
>
> Never feel that you have to become someone else to be worthy of love,
> kindness or appreciation. The person you are today is already worth
> celebrating.
>
> May your days be filled with genuine smiles, your heart with peace,
> and your future with opportunities that make you proud.
>
> Happy 18th birthday, Rizaabiii. May this be the beginning of something
> truly beautiful.
>
> With all my love.

This is a starting draft. Edit it to sound like the owner and avoid
including anything that is not true.

### Final screen

After the letter, show:

**"Happy 18th Birthday, Rizaabiii."**

**"Your story is yours to write. Make this chapter unforgettable."**

A final button:

**"Visit my world again"**

This returns to the world map so she can revisit every destination.

------------------------------------------------------------------------

# 15. Music and sound design

Use a gentle ambient soundtrack that supports the fantasy atmosphere.

Requirements: - Muted by default. - A visible play/pause control. - A
volume control. - A track title or simple "Birthday soundtrack" label. -
Sound effects for opening the portal, opening gifts, discovering stars
and extinguishing candles. - Respect reduced-motion and sound
preferences. - Never autoplay audio with sound. - If a file is missing
or unsupported, the website must continue to work.

Use only original, licensed or otherwise permitted audio. Add audio
files under `public/audio/` and document the filenames.

Suggested optional asset names:

``` text
public/audio/world-ambience.mp3
public/audio/portal-open.mp3
public/audio/gift-reveal.mp3
public/audio/star-discovery.mp3
public/audio/candle-blow.mp3
public/audio/finale-music.mp3
```

------------------------------------------------------------------------

# 16. Content configuration --- make every message editable

All personal content should live in one configuration file. This allows
the owner to change the wording without editing the UI components.

Example:

``` ts
export const birthdayWorld = {
  name: "Rizaabiii",
  age: 18,
  birthday: "2026-12-24",
  timeZone: "Asia/Kolkata",

  intro: {
    eyebrow: "A little world has been waiting for you",
    title: "Rizaabiii",
    subtitle: "An invitation to a world made just for you",
    button: "Open your world"
  },

  welcomeMessage:
    "Welcome, Rizaabiii. Every little corner of this world has something waiting for you.",

  birthdayLetter: {
    heading: "To my dearest Rizaabiii",
    paragraphs: [
      "Replace this with your personal birthday letter.",
      "Add another paragraph here."
    ],
    signature: "With all my love"
  },

  gardenMessages: [
    "You deserve all the gentle and beautiful things life can offer.",
    "May this new chapter bring you countless reasons to smile.",
    "Never forget how special you are."
  ],

  gifts: [
    {
      id: "letter",
      title: "A letter from me",
      message: "Write your personal message here."
    },
    {
      id: "wishes",
      title: "A jar of wishes",
      message: "Write your birthday wish here."
    },
    {
      id: "reminder",
      title: "A little reminder",
      message: "Write an encouraging note here."
    },
    {
      id: "promise",
      title: "A promise card",
      message: "Write a thoughtful and realistic promise here."
    },
    {
      id: "playlist",
      title: "A playlist in a box",
      message: "Add a playlist link and explain why you chose it."
    },
    {
      id: "mystery",
      title: "The mystery gift",
      message: "Write the final gift message here."
    }
  ],

  wishes: [
    "May happiness find you in the smallest moments.",
    "May you always have the courage to choose your own path."
    // Add the remaining wishes until there are exactly 18.
  ],

  timelineMessages: [
    "A beautiful new chapter begins.",
    "There are so many good things still ahead."
  ],

  finale: {
    romanticReveal: "Add your personal romantic message here.",
    finalHeading: "Happy 18th Birthday, Rizaabiii",
    finalMessage: "Your story is yours to write. Make this chapter unforgettable."
  }
};
```

Keep quiz questions, game responses, hidden object messages, audio paths
and optional media paths in this file or in clearly separated data
files.

------------------------------------------------------------------------

# 17. Responsive experience

## Mobile

Mobile is a priority because the recipient is likely to open the shared
link on her phone.

-   Make the world map vertical or swipeable.
-   Keep navigation accessible with one thumb.
-   Avoid tiny clickable stars and flowers.
-   Use a minimum comfortable touch target around 44 × 44 CSS pixels.
-   Keep the cake within the screen width.
-   Make gift and letter cards readable without horizontal scrolling.
-   Make games touch-friendly.
-   Use lighter particle effects on lower-powered devices.
-   Avoid horizontal overflow.

## Desktop

-   Use a wide fantasy landscape with layered scenery.
-   Allow subtle parallax on the background.
-   Keep content centred and readable.
-   Use hover effects as enhancements, not as the only way to discover
    an interaction.
-   Keep navigation visible and predictable.

------------------------------------------------------------------------

# 18. Accessibility, privacy and reliability

-   Use semantic HTML and accessible names for interactive objects.
-   Provide keyboard navigation and visible focus styles.
-   Give every meaningful illustration and media item suitable
    alternative text.
-   Do not rely on colour alone to communicate states.
-   Respect `prefers-reduced-motion`.
-   Keep text contrast strong, particularly on dark fantasy backgrounds.
-   Make all essential interactions possible without a microphone.
-   Request microphone permission only after a clear user action.
-   Never record or transmit microphone audio.
-   Stop microphone tracks immediately after use.
-   Do not autoplay music with sound.
-   Include graceful fallbacks for missing images, video, audio and
    browser features.
-   Avoid flashing lights and rapid motion.
-   Do not require account creation or sign-in to view the birthday
    website.
-   Do not collect visitor personal data unnecessarily.

------------------------------------------------------------------------

# 19. Performance and implementation quality

-   Optimise image and video assets.
-   Lazy-load media below the fold.
-   Use responsive image sizes.
-   Avoid rendering hundreds of particles at once.
-   Use CSS for simple ambient effects.
-   Throttle or optimise pointer/parallax interactions.
-   Clean up timers, animation frames, event listeners and audio
    resources.
-   Avoid unnecessary component re-renders.
-   Test on a real iPhone, Android phone and desktop browser.
-   Make the website usable if animation or microphone access is
    unavailable.

------------------------------------------------------------------------

# 20. Testing checklist

## World and navigation

-   [ ] Portal opens correctly.
-   [ ] Welcome message appears.
-   [ ] World map displays every destination.
-   [ ] Every destination can be opened and revisited.
-   [ ] Mobile navigation is comfortable and clear.

## Countdown and birthday

-   [ ] Countdown targets 24 December 2026.
-   [ ] `Asia/Kolkata` is used by default.
-   [ ] Birthday state appears at the correct local time.
-   [ ] No negative countdown appears after the birthday.

## Enchanted Garden

-   [ ] Flowers, butterflies, fireflies and envelopes respond to
    touch/click.
-   [ ] Hidden messages display correctly.
-   [ ] Garden completion state works.
-   [ ] Hidden messages are editable.

## Birthday Palace

-   [ ] Cake and all eighteen candles render correctly.
-   [ ] Microphone permission is requested only after a user action.
-   [ ] Candle detection is calibrated and does not trigger too easily.
-   [ ] Tap-to-blow fallback works.
-   [ ] Microphone tracks stop after use.
-   [ ] Relight interaction works.

## Gifts and games

-   [ ] Every gift opens and can be reopened.
-   [ ] All messages are editable.
-   [ ] Quiz questions and answers work.
-   [ ] Heart-catching game works with touch and mouse.
-   [ ] Mystery boxes work and can be replayed.

## Wishes and finale

-   [ ] Exactly eighteen stars are displayed.
-   [ ] Every star reveals its own message.
-   [ ] Constellation completion effect works.
-   [ ] Time capsule is accessible and does not create a dead end.
-   [ ] Cinematic sequence has a fallback.
-   [ ] Romantic reveal and final letter display correctly.
-   [ ] Finale music is opt-in.
-   [ ] "Visit my world again" returns to the map.

## Final quality

-   [ ] No broken images, audio or video.
-   [ ] No console errors.
-   [ ] No horizontal overflow on mobile.
-   [ ] Keyboard access and visible focus states work.
-   [ ] Reduced-motion mode works.
-   [ ] Public URL opens without a hosting-platform login.
-   [ ] Every personal message has been reviewed before sharing.

------------------------------------------------------------------------

# 21. Build and deployment plan

1.  Create the Next.js project with TypeScript.
2.  Set up Tailwind CSS, Framer Motion, Lucide React and Canvas
    Confetti.
3.  Build the typography, colour tokens, background layers and shared
    animation system.
4.  Build the portal and world map first.
5.  Implement each destination as an independent component.
6.  Add the message content through the configuration file.
7.  Implement the cake and microphone feature with a tap fallback.
8.  Implement the games and eighteen-star constellation.
9.  Build the time capsule and three-part grand finale.
10. Add sound effects and optional music.
11. Test the complete journey on mobile and desktop.
12. Deploy to Vercel or another compatible host.

### Local development

``` bash
npm install
npm run dev
```

### Production build

``` bash
npm run build
```

Test microphone access on localhost during development and on the
deployed HTTPS website.

### Public sharing

Configure deployment so the website is publicly accessible. The
recipient should be able to open the shared URL in Safari, Chrome or
another modern browser without signing in to Vercel or the hosting
provider.

Before sharing, open the public link in a private/incognito browser
window and test the complete experience as a visitor.

------------------------------------------------------------------------

# 22. Final creative direction for the developer

The finished project must not look like a birthday template with a
fantasy background. The fantasy world must be part of the interaction
itself.

-   The portal is the entrance.
-   The map is the navigation.
-   The garden is where she discovers personal messages.
-   The palace is where she celebrates and blows out the candles.
-   The gift universe is where she opens written surprises.
-   The playful planet is where she has fun.
-   The eighteen stars are eighteen wishes for her future.
-   The time capsule is the key to the final reveal.
-   The finale brings the entire world together before delivering the
    personal letter.

Use a consistent lavender, lilac, blush pink and midnight-violet visual
identity. Prioritise emotional storytelling, elegance, responsive
performance and delightful interactions.

**The feeling to create:**

"She didn't just open a birthday website. She entered a little universe
someone took the time to build for her --- and every corner had
something kind waiting to be discovered."

**Project title:** Rizaabiii's World --- Chapter 18\
**Final message:** Happy 18th Birthday, Rizaabiii. 💜
