"""Writes the pronunciation of every word in content/words to content/audio/ipa.json. Run: npm run ipa:make"""

import json
from pathlib import Path

from speech import dictionary_form, phonemes

words = json.loads(Path(".audio/words.json").read_text("utf-8"))
found = {word: dictionary_form(sounds) for word, sounds in zip(words, phonemes(words), strict=True)}
Path("content/audio/ipa.json").write_text(
    json.dumps(dict(sorted(found.items())), ensure_ascii=False, indent=0) + "\n", "utf-8"
)
print(f"{len(found)} pronunciations.")
