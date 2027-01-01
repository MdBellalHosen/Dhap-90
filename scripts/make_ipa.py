"""Writes the pronunciation of every word in content/words to content/audio/ipa.json. Run: npm run ipa:make"""

import json
from pathlib import Path

from speech import dictionary_form, phonemes

words = json.loads(Path(".audio/words.json").read_text("utf-8"))
sounds = phonemes([word for _, word in words])
found = {id: dictionary_form(sound) for (id, _), sound in zip(words, sounds, strict=True)}
Path("content/audio/ipa.json").write_text(
    json.dumps(dict(sorted(found.items())), ensure_ascii=False, indent=0) + "\n", "utf-8"
)
print(f"{len(found)} pronunciations.")
