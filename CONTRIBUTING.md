# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Finnish:** what people say to someone they don't know well, in the standard forms: *minä olen*,
  not *mä oon*. *Sinä* for you. Leave out *minä* and *sinä* where people do.
- **Spelling:** standard spelling. Write numbers as words.
- **The learner's name:** the only part that changes with the voice, `{Mikko|Aino}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A compound it divides
  wrongly goes in its `SPLIT` list; a word said otherwise than it is spelled goes in `SAID`.
- **Notes:** a note can have Finnish in it, in [square brackets]; the Finnish voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
