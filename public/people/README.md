# Member art

Two separate things, in two folders:

| File | Size | Used where |
|---|---|---|
| `public/people/<slug>.jpg` | 400 × 400 square | the round avatar — **all 20 people** |
| `public/people/cards/<slug>.jpg` | 640 × 560 landscape | the picture panel at the top of a card — **13 people only** |

Missing files render as the gold monogram and an empty panel. Nothing breaks,
and you can add them one at a time.

## Which people get a card picture

Set by `media` in `src/i18n/dictionaries/voices.id.ts`. The mix is deliberate —
the text-only cards are what give the wall its rhythm, so don't give all twenty
a picture.

**`portrait`** — a still of them mid-sentence, as if paused in a video:
`damar` · `maria` · `theresia` · `veronika` · `stefanus` · `angela`

**`community`** — them among their community:
`bernardus` · `yosef` · `fransiska` · `ignasius` · `markus` · `petrus` · `yustinus`

**`none`** — no picture, type only:
`yohana` · `clara` · `antonius` · `gregorius` · `agnes` · `lidwina` · `katarina`

---

# Generation prompts

Everything is rendered **greyscale on the card**, so don't fight for colour —
fight for contrast and expression. Faces read at about 32px in the avatar, so
tight crops and clear light matter far more than detail.

## House style — prepend to every prompt below, unchanged

> Documentary photograph, natural available light, shot on a 50mm lens at
> f/2. Indonesian people, real and unposed, ordinary clothes — no studio
> lighting, no corporate headshot polish, no stock-photo smiles. Warm, slightly
> underexposed, fine natural grain. Photographed with respect and at eye level,
> never from above. No text, no logos, no watermarks.

That block being identical across all of them is what makes twenty separate
images look like one photographer followed one community around.

## Avatars — all 20

Append to the house style:

> Tight head-and-shoulders portrait, face filling most of the frame, looking
> just off camera, mid-expression rather than smiling for a photo. Plain dark
> background falling away behind them. Square crop.

Then per person, add the one line that makes them a person and not a type:

Everything is rendered **greyscale on the card**, so don't fight for colour —fight for contrast and expression. Faces read at about 32px in the avatar, sotight crops and clear light matter far more than detail.Documentary photograph, natural available light, shot on a 50mm lens at f/2. Indonesian people, real and unposed, ordinary clothes — no studiolighting, no corporate headshot polish, no stock-photo smiles. Warm, slightly underexposed, fine natural grain. Photographed with respect and at eye level, never from above. No text, no logos, no watermarks.Tight head-and-shoulders portrait, face filling most of the frame, looking just off camera, mid-expression rather than smiling for a photo. Plain dark background falling away behind them. Square crop.a man in his late 30s, Surabaya, tired but at ease, short hair, plain dark polo


| Slug | Add |
|---|---|
| `damar` | a man in his late 30s, Surabaya, tired but at ease, short hair, plain dark polo |
| `yohana` | a woman in her mid 20s, Medan, Batak features, quietly composed, hair tied back |
| `bernardus` | a man in his early 30s, Flores, weathered from the sea, open collar |
| `clara` | a woman in her 40s, Jakarta, warm and unhurried, small crucifix at the neck |
| `yosef` | a Papuan man in his 30s, Jayapura, steady direct gaze, close-cropped hair and beard |
| `maria` | a Minahasan woman in her 30s, Manado, mid-laugh, expressive |
| `antonius` | a Chinese-Indonesian man in his late 40s, Bandung, glasses, plain shirt, thoughtful |
| `fransiska` | a woman in her early 30s, Semarang, animated, talking with her hands |
| `gregorius` | a man in his early 40s, Makassar, reserved, slight smile, plain shirt |
| `theresia` | a woman in her 50s, Yogyakarta, kind and practical, hair in a bun |
| `ignasius` | a Karo Batak man in his 40s, Berastagi, patient, plain jacket |
| `veronika` | a woman in her 50s, Palembang, wearing a simple patterned blouse, gentle |
| `markus` | a man in his late 50s, Kupang, greying, teacherly, reading glasses pushed up |
| `agnes` | a woman in her late 20s, from Flores living in Bali, alert, small earrings |
| `petrus` | a Marind man in his 50s, Merauke, dignified, strong bone structure |
| `lidwina` | a woman aged 20, Malang, student, thoughtful and slightly guarded |
| `stefanus` | a man in his early 30s, Pontianak, quiet concentration, short neat hair |
| `katarina` | a Batak woman in her 40s, Balikpapan, open face, mid-conversation |
| `yustinus` | a man in his mid 20s, Solo, practical clothes, sleeves pushed up |
| `angela` | a woman in her 30s, Batam, alert and warm, simple hijab-free short hair |

## Card pictures — `portrait` (6)

These stand in for a still from a video of them talking. Append to the house
style:

> A frame paused mid-sentence: mouth slightly open, hands caught moving,
> looking slightly off-camera at an unseen interviewer. Shallow focus, plain
> indoor background well behind them. Landscape crop, subject on one third.

Per person:

| Slug | Add |
|---|---|
| `damar` | in a church hall after a meeting, plastic chairs stacked behind, holding a coffee cup |
| `maria` | in a choir rehearsal room, sheet music on a stand beside her |
| `theresia` | in a simple kitchen, large cooking pots visible behind her |
| `veronika` | in the front room of a small house, plastic chairs and a rosary on the table |
| `stefanus` | on an organ bench in an empty church, pipes soft behind him |
| `angela` | outside a church at dawn, wearing a work uniform, Batam street behind |

## Card pictures — `community` (7)

Them among their community. Append to the house style:

> A group caught in the middle of doing something together, nobody posing for
> the camera. Several people, warm practical light, movement and slight blur.
> Landscape crop.

Per person:

| Slug | Add |
|---|---|
| `bernardus` | a night procession in Larantuka, candles carried through a village street |
| `yosef` | young Papuans sitting in a circle outdoors beside a lake, guitars on laps |
| `fransiska` | a room of young people mid-discussion, sitting on the floor in a circle |
| `ignasius` | children in altar-server robes being shown something at the altar |
| `markus` | a classroom of secondary students, hands up, teacher at the side |
| `petrus` | a village Mass with traditional Marind drums and dress alongside vestments |
| `yustinus` | young men painting a fence together, paint tins on the ground |

---

## On the verses

`voices.id.ts` carries a `verse` field, and it is deliberately **a reference
only** — "Matius 18:20" — never the translated text. Indonesian Scripture
translations are under copyright; a citation isn't. It also reads better on a
card than a wrapped block of quoted text.

---

## ⚠️ Before this goes public

**All twenty of these people are invented.** They exist so the wall reads as a
community instead of a placeholder, and the page says so — a "Cerita ilustrasi"
chip under the title, plus a line at the bottom of each person's panel.

Fabricated member stories are a real problem for this site in particular: the
whole promise is genuine connection, so it's the one kind of dishonesty that
would sting most if a visitor spotted it. Two honest ways out:

1. **Replace them with real members.** You already have the communities — Pria
   Sejati, Patriot, the OMK groups. Twenty short interviews and twenty photos,
   and the section becomes the most persuasive thing on the site. Real stories
   will beat anything written for them.
2. **Leave the labels on** until then. They're built to be easy to keep.

To make one real: keep the `slug`, rewrite that entry in **both**
`voices.id.ts` and `voices.en.ts`, add their photos here, and delete that slug
from the `ILLUSTRATIVE` array at the bottom of `voices.id.ts`. When that array
empties, the chip and the per-person note stop rendering by themselves — there
is no second place to remember to update.
