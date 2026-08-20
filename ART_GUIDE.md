# CATtoday Art Guide

## Art Direction

CATtoday should feel like a quiet pixel-pet room, not a UI-heavy minigame. The cat is the main focus. Furniture and room props should support the feeling that the cat lives here even when the player is away.

## Visual Rules

- Canvas: portrait backgrounds at 750 x 1334.
- Sprite base: cat animation frames at 32 x 32, scaled in app.
- Pixel style: crisp edges, no blurred painterly rendering, no photoreal textures.
- Lighting: soft, warm daytime light; cool blue night light with clear moon/stars.
- Backgrounds should include static furniture directly in the image whenever possible.
- Foreground layers should be limited to cat, temporary food/toy effects, bubbles, and invisible hit zones.
- UI should stay in the top or top-right area. The lower half of the screen belongs to cat interaction.

## Palette Notes

- Main room: warm yellow wallpaper, honey wood floor, dark brown window/furniture outlines.
- Day accents: pale blue sky, cream sunlight, warm yellow highlights.
- Night accents: desaturated blue window, muted gray wall, pale moonlight.
- Cat: dark charcoal body, cyan eyes, small coral nose/blush.
- UI: cream paper panels, dark brown borders, muted pixel icons.

## Layering Rules

- Bake static scene objects into backgrounds:
  - shelves
  - rugs
  - windows
  - scratching post
  - cardboard boxes
  - fixed bowls or beds, if they do not need to move
- Keep as separate sprites only when needed:
  - cat
  - food appearing/disappearing
  - movable toys
  - short-lived mood icons
  - optional skins/accessories
- Use transparent hit zones over baked background objects for interaction.

## Needed Backgrounds

- `room_day`: main room, sun and sunlight through window.
- `room_night`: same room, moon, stars, moonlight.
- `toy_corner`: toy shelf, scratching post, rug, box, open floor.
- `feeding_corner`: bowl, water, mat, food storage.
- `sleep_corner`: cat bed, blanket, low warm lamp.
- `rain_window`: rainy window mood scene.

## Needed Cat Animation Sets

- idle breathing
- walk left / right
- sit and look around
- look out window
- stretch
- wash face
- scratch ear
- eat / sniff bowl
- drink water
- sleep breathing
- sleep turn-over
- wake up
- play with yarn
- pounce toy
- refuse / walk away
- happy pet response

## UI Plan

- Top-left: compact status icons only.
- Top-right: folded corner menu.
- Expanded menu entries:
  - rooms
  - skins
  - future keepsakes/settings
- No bottom navigation; keep the lower half free for cat movement and touch.

## Performance Budget

- Prefer one background image plus cat sprite.
- Avoid stacking visible object sprites over detailed backgrounds.
- Keep large backgrounds under 500 KB where possible.
- Avoid CSS transitions on frequently changing values.
- Avoid frequent storage writes during active play.
