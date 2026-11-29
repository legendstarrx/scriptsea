---
title: "Gemini Omni Flash Prompt Guide: How to Write Prompts in Google Flow"
slug: omni-flash-prompt-guide
description: "How to write Gemini Omni Flash prompts that work: one take or timed cuts, dialogue and sound, references, conversational edits and copy-ready examples for 15-second clips."
date: 2026-11-29
readTime: 9 min read
heroImage: /blog/omni-flash-prompt-guide.webp
heroAlt: "A Gemini Omni Flash prompt marked single continuous shot with dialogue and sound lines, next to a 15-second clip and a chat-style edit"
relatedLinks:
  - title: Free Omni Flash Prompt Generator
    href: /omni-flash-prompt-generator
  - title: Free Google Flow Prompt Generator
    href: /google-flow-prompt-generator
---

Gemini Omni Flash is Google's newest video model, and it doesn't behave like the older ones. It cuts between shots on its own. It makes sound with every clip. It lets you edit a video by chatting with it. And if you mention a phone or a tripod in your prompt, there's a good chance one shows up in the shot.

Once you know these habits, Omni Flash is one of the easiest models to get good results from. This guide covers how to write prompts for it, with the rules that save the most credits and examples you can copy.

## What Omni Flash is and where to use it

Google launched the Gemini Omni family at I/O on May 19, 2026, with Omni Flash as the first model. On November 5, 2026, Google released **Gemini Omni 1.2 Flash**, which made a few changes that matter for prompting:

- **Clips up to 15 seconds**, up from 10. You can pick any length from 3 to 15 seconds.
- **More natural speech and better lip-sync**, so talking clips sound less robotic.
- **Better consistency** for characters, objects and scenes from the first frame to the last, including when you extend a clip or work between a first and last frame.
- **Conversational edits** that keep everything you didn't ask to change.

You can use it in Google Flow, the Gemini app and through Google's API and cloud tools. Availability depends on your plan, and Google has said Flow is coming to free users too.

Omni can work from text, images, short video clips and audio. Google's page says video references can be up to three seconds long, which is enough to copy a pose or a movement.

## Rule 1: Decide between one take and cuts

This is the most important Omni Flash habit. **It builds multi-shot sequences by default.** If you describe a person talking to the camera and don't say otherwise, you might get three or four different angles in one clip.

So decide before you write:

**One take:** add "single continuous shot, no scene cuts" near the start. Google's own examples use similar wording, like "one continuous shot, no jump cuts".

> Single continuous shot, no scene cuts. Medium close-up at eye level. A woman in her 30s with short curly hair and a mustard sweater sits at a kitchen table and looks at the viewer...

**Planned cuts:** give each shot a time range, so Omni cuts where you want instead of where it guesses.

> [0-4s] Wide shot: a delivery van pulls up outside a small bakery at sunrise. [4-9s] Medium shot: the baker carries a tray of bread to the door. [9-15s] Close-up: she hands a warm loaf to the driver and they both laugh.

## Rule 2: Describe the whole shot in full sentences

Omni Flash rewards detail. Short phrases like "woman, kitchen, happy, talking" give you a generic clip. Write the shot the way you'd describe it to a friend:

1. **Subject:** who, with a few clear details
2. **Action:** what they do, in order
3. **Setting:** where it is
4. **Light:** what the light is like
5. **Camera:** the framing and any movement
6. **Sound:** dialogue, sound effects, and whether there's music

Google's examples often follow a "when this happens, do that" pattern for effects, like "When the person touches the mirror, make the mirror ripple like liquid." That's a useful shape when you want something to happen at a specific moment.

## Rule 3: Describe the view, not the gear

If your prompt says "filmed on a phone on a tripod", Omni may draw a phone or a tripod into the scene. Describe what the viewer sees instead:

| Instead of this | Write this |
| --- | --- |
| Filmed on an iPhone on a tripod | Static shot at eye level |
| Selfie video on a phone | Selfie angle at arm's length |
| Shot with a drone | Aerial shot, slowly moving forward |
| GoPro footage | First-person view, moving fast |

In Flow, you set the clip length and the aspect ratio in the settings, so you don't need them in the prompt.

## Rule 4: Always direct the sound

Omni Flash makes audio with every clip. If you don't say what you want, it decides for you, and that can mean random music or lines nobody wrote.

- **Dialogue:** the exact words in quotes, who says them, and the language. *She says in English, "I wasn't expecting it to work this fast."*
- **Sound effects:** name them. *The kettle clicks off, a spoon taps the cup.*
- **Background:** *Quiet kitchen sounds, birds outside the window.*
- **Music:** say "no music" if you'll add your own. Google's examples use "No music, just realistic real world sound."

**Fill the clip with words.** People speak about 2 to 3 words per second. A 10-second talking clip needs roughly 22 to 28 words. Too few and you get awkward pauses. Too many and the line gets rushed or cut.

## Rule 5: Say which hand holds what

Objects can appear, vanish or swap hands in AI video when the prompt is vague. Omni Flash follows physical detail well, so spell it out:

> Her left hand holds the coffee cup the whole time. Her right hand gestures while she talks.

This matters most in selfie-style clips. If the view comes from her extended right arm, say that her right hand stays out of frame.

## Rule 6: Ask for no text, or quote the text you want

Many video models add captions and random words to the screen. If you'll add captions in the edit, end the prompt with "No captions, no subtitles, no on-screen text."

If you do want words in the video, Omni is good at it. Put them in quotes, give the language and say where and how they appear:

> The words "OPEN TODAY" appear in bold white English letters across the top of the frame for the last three seconds.

## Using references in Omni Flash

Omni can take a mix of images, a short video clip and audio. A few ways to use them:

- **A character image** to keep the same person across clips. Attach it and say "use this person as they are". Don't describe a different face or outfit in the text.
- **A scene image** of an empty location, so the room stays the same every time.
- **A short video clip** (up to three seconds) to copy a movement. Google's example wording is "Apply the pose and motion from input video to provided character from this image."
- **A sketch or drawing as a guide** for movement. Google's examples add "do not show the drawing in the final video" so it isn't drawn into the clip.

For more on keeping a face the same across a whole video, see [why your AI characters keep changing faces](/blog/ai-character-consistency).

## Editing by chatting

This is where Omni stands apart. Instead of rewriting the whole prompt, you can make a change in plain language, and it keeps the rest of the clip:

> Change the camera angle to over her shoulder.
>
> Make it night time, with the room lit by one lamp.
>
> Remove the cup from the table.

Edits build on each other, so you can shape a clip step by step. It's also a cheap way to make ad variations: same clip, different setting or product colour.

## 4 Omni Flash prompt examples you can copy

### 1. Talking clip, one take (10 seconds)

> Single continuous shot, no scene cuts. Medium close-up at eye level. A man in his late 20s with short dreadlocks and a plain olive t-shirt sits on a sofa in a bright, lived-in living room and talks to the viewer with real energy. He says in English, "If your phone storage is always full, delete this one hidden folder. It cleared ten gigs on mine in about a minute." His left hand holds his phone, his right hand gestures as he talks. Natural daylight from a window. No music, just the room sound. No captions, no subtitles, no on-screen text.

### 2. Timed product sequence (12 seconds)

> [0-3s] Close-up: a hand pours coffee beans into a small grinder on a kitchen counter. [3-7s] Close-up, slow push-in: fresh ground coffee falls into a paper filter as steam rises from a kettle. [7-12s] Medium shot: a woman in a grey hoodie takes her first sip by the window and smiles. Soft morning daylight, true-to-life colour. Sound: beans rattling, the grinder whirring, water pouring, a quiet sip. No music. No on-screen text.

### 3. Cinematic b-roll (8 seconds)

> Two shots. [0-4s] Aerial shot, slowly moving forward: mist drifts over green tea fields on a hillside at sunrise. [4-8s] Close-up, static: a tea picker's hands pluck fresh leaves and drop them into a woven basket. Soft golden light. Sound: birds, a light breeze, leaves rustling. No dialogue, no music.

### 4. On-screen text ad (6 seconds)

> Single continuous shot, no scene cuts. Close-up, slow orbit around a pair of white sneakers on wet pavement at dusk, puddles reflecting street lights. The words "BUILT FOR RAIN" appear in bold white English letters across the top of the frame for the last two seconds. Sound: light rain, a car passing in the distance. No music.

## Common Omni Flash mistakes

- **Forgetting "single continuous shot"** and getting cuts you didn't want.
- **Naming the phone, tripod or camera**, which can put them in the shot.
- **Leaving the audio open**, so Omni adds music or invents lines.
- **Too little dialogue** for the clip length, which leaves dead air.
- **Vague hands and props**, so things vanish or double.
- **Re-describing a person** that's already in a reference image.

## Write Omni Flash prompts in seconds

Our free [Omni Flash Prompt Generator](/omni-flash-prompt-generator) writes prompts with these rules built in: one take or timed cuts, quoted dialogue, named sounds and props that stay put. If you switch between models inside Flow, our free [Google Flow Prompt Generator](/google-flow-prompt-generator) writes for Veo 3.1 or Omni Flash, whichever you pick.

Not sure which model to use? Read our [comparison of Seedance, Kling, Veo and Omni Flash](/blog/best-ai-video-model-comparison), or see our guides for [Veo 3.1](/blog/veo-3-prompt-guide), [Kling](/blog/kling-ai-prompt-guide) and [Seedance](/blog/seedance-prompt-guide).

## FAQ

### How long can a Gemini Omni Flash video be?

With Omni 1.2 Flash, up to 15 seconds per clip, and you can pick any length from 3 to 15 seconds. The earlier Omni 1.1 Flash went up to 10 seconds.

### How do I stop Omni Flash from cutting between shots?

Add "single continuous shot, no scene cuts" near the start of your prompt. Omni builds multi-shot sequences by default unless you tell it otherwise.

### Why does a phone or tripod appear in my Omni Flash video?

Usually because the prompt mentioned it. Describe the viewpoint instead, like "static shot at eye level" or "selfie angle at arm's length".

### Can I edit an Omni Flash video without starting over?

Yes. Omni supports conversational edits. Ask for one change at a time in plain language, like "change the camera angle to over her shoulder", and it keeps the rest of the clip.

## Try ScriptSea free

[ScriptSea](/ai-script-generator) turns your idea into a full script and a timed prompt for every clip, for Omni Flash, Veo, Seedance, Kling and more. [Try ScriptSea free](/register). You get 3 free scripts, no card needed.
