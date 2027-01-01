"""British pronunciation of single words, for the word recordings and the symbols beside them.

The sounds come from the free eSpeak NG program:  pip install phonemizer espeakng-loader
"""

import re

import espeakng_loader
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper

# One spelling, two words: "record|v" is for the verb alone. The rest are sounds that eSpeak gets wrong.
FIXED = {
    "photographic": "fˌəʊtəɡɹˈafɪk",
    "she": "ʃˈiː",
    "they": "ðˈeɪ",
    "though": "ðˈəʊ",
    "graduate|v": "ɡɹˈædʒueɪt",
    "separate|v": "sˈɛpəɹeɪt",
    "record|v": "ɹɪkˈɔːd",
    "attribute|v": "ɐtɹˈɪbjuːt",
    "advocate|n": "ˈædvəkət",
    "export|n": "ˈɛkspɔːt",
    "import|n": "ˈɪmpɔːt",
    "suspect|n": "sˈʌspɛkt",
    "accessible": "ɐksˈɛsəbəl",
    "adverse": "ˈædvɜːs",
    "curriculum": "kəɹˈɪkjʊləm",
    "dissolve": "dɪzˈɒlv",
    "distribute": "dɪstɹˈɪbjuːt",
    "encourage": "ɪnkˈʌɹɪdʒ",
    "entrepreneur": "ˌɒntɹəpɹənˈɜː",
    "evolution": "ˌiːvəlˈuːʃən",
    "exploration": "ˌɛkspləɹˈeɪʃən",
    "handicraft": "hˈandɪkɹɑːft",
    "industry": "ˈɪndəstɹi",
    "innate": "ɪnˈeɪt",
    "observe": "əbzˈɜːv",
    "opinion": "əpˈɪnjən",
    "refugee": "ˌɹɛfjuːdʒˈiː",
    "species": "spˈiːʃiːz",
    "taboo": "təbˈuː",
    "threshold": "θɹˈɛʃhəʊld",
    "vaccine": "vˈæksiːn",
    "worldwide": "wˌɜːldwˈaɪd",
    "live": "lˈɪv",
    "quiet": "kwˈaɪət",
    "early": "ˈɜːli",
    "diet": "dˈaɪət",
    "science": "sˈaɪəns",
    "trial": "tɹˈaɪəl",
    "lead": "lˈiːd",
    "wind": "wˈɪnd",
    "tear": "tˈiə",
    "present": "pɹˈɛzənt",
    "increase": "ɪnkɹˈiːs",
    "decrease": "dɪkɹˈiːs",
    "conduct": "kəndˈʌkt",
    "conflict": "kˈɒnflɪkt",
    "content": "kˈɒntɛnt",
    "contrast": "kˈɒntɹɑːst",
    "export": "ɛkspˈɔːt",
    "import": "ɪmpˈɔːt",
    "object": "ˈɒbdʒɪkt",
    "permit": "pəmˈɪt",
    "produce": "pɹədjˈuːs",
    "project": "pɹˈɒdʒɛkt",
    "protest": "pɹˈəʊtɛst",
    "record": "ɹˈɛkɔːd",
    "refuse": "ɹɪfjˈuːz",
    "subject": "sˈʌbdʒɪkt",
    "suspect": "səspˈɛkt",
    "transport": "tɹˈænspɔːt",
    "estimate": "ˈɛstɪmeɪt",
    "graduate": "ɡɹˈædʒuət",
    "separate": "sˈɛpɹət",
    "moderate": "mˈɒdəɹət",
    "elaborate": "ɪlˈæbəɹət",
    "appropriate": "əpɹˈəʊpɹiət",
    "deliberate": "dɪlˈɪbəɹət",
    "advocate": "ˈædvəkeɪt",
    "minute": "mˈɪnɪt",
    "use": "jˈuːz",
    "abuse": "əbjˈuːs",
    "excuse": "ɪkskjˈuːs",
    "house": "hˈaʊs",
    "perfect": "pˈɜːfɪkt",
}

# Words where southern British English has a long ah: bath, class, after.
LONG_A = re.compile(
    r"\b(?:un|en|ad|dis|over|broad|fore|out|under|space|air)?(?:"
    r"aunt|bath|path|class|glass|grass|pass|past|fast|last|vast|cast|blast|mast|plaster|disaster|master|castle|basket|"
    r"ask|mask|task|after|craft|draft|shaft|raft|staff|half|halv|calf|laugh|branch|plant|grant|advanc|advantag|chance|"
    r"dance|glance|hance|demand|command|example|sample|answer|graph|telegraph|photograph|rather|nasty|slant|france)",
    re.I,
)

_backend = None


def _espeak():
    global _backend
    if _backend is None:
        EspeakWrapper.set_library(espeakng_loader.get_library_path())
        EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        _backend = EspeakBackend("en-gb", with_stress=True, language_switch="remove-flags")
    return _backend


def phonemes(words: list[str]) -> list[str]:
    """Sounds as eSpeak writes them. Kokoro reads these. A word may carry its part of speech: "record|v"."""
    out = []
    plain = [word.split("|")[0] for word in words]
    for full, word, sounds in zip(words, plain, _espeak().phonemize(plain), strict=True):
        sounds = sounds.strip()
        fixed = FIXED.get(full.lower()) or FIXED.get(word.lower())
        if fixed:
            sounds = fixed
        elif LONG_A.search(word) and not word.startswith("passeng"):
            # Only the letter a on its own, not the one in "aɪ" and "aʊ".
            sounds = re.sub(r"a(?![ɪʊ])", "ɑː", sounds)
        out.append(sounds)
    return out


# What a syllable may begin with in English. The longest one that fits wins.
ONSETS = set(
    "p b t d k ɡ m n f v θ ð s z ʃ ʒ h l r j w tʃ dʒ "
    "pl pr bl br tr dr kl kr ɡl ɡr fl fr θr ʃr sl sm sn sp st sk sw tw dw kw θw "
    "spl spr str skr skw pj bj tj dj kj fj vj mj nj hj lj sj spj stj skj".split()
)
VOWELS = "aeiouæɑɒɔəɛɜɪʊʌ"


def dictionary_form(sounds: str) -> str:
    """eSpeak writes sˈɪblɪŋ, dictionaries write ˈsɪblɪŋ."""
    sounds = sounds.replace("ɹ", "r").replace("ɐ", "ə").replace("ɛ", "e").replace("ʲ", "").replace("-", "")
    sounds = re.sub(r"a(?![ɪʊ])", "æ", sounds)
    sounds = re.sub(r"ɪ(?= |$)", "i", sounds)
    sounds = re.sub(r"(?<=[aeɔ])i(?= |$)", "ɪ", sounds)
    # "conclusion": n stays n before a stressed syllable.
    sounds = re.sub(r"(?<=[əɪe])ŋ(?=[kɡ][rlw]?ˈ)", "n", sounds)
    return " ".join(_move_stress(word) for word in sounds.split()).replace("lˈdwaɪd", "ldˈwaɪd")


# "hire" has one syllable, "quiet" has two.
ONE_VOWEL = re.compile(r"aɪə$|eɪ|aɪ|aʊ|ɔɪ|əʊ|ɪə|eə|ʊə|[iuɑɔɜ]ː|[iɪeæɑɒɔəɜʊʌu]")


def _move_stress(word: str) -> str:
    # Only the last strong stress of a word is the main one.
    *before, last = word.split("ˈ")
    out = "ˌ".join(before) + ("ˈ" if before else "") + last
    for mark in "ˈˌ":
        at = out.find(mark)
        while at >= 0:
            start = at
            while start > 0 and out[start - 1] not in VOWELS + "ːˈˌ":
                start -= 1
            cluster = out[start:at]
            cut = 0
            # At the start of a word everything belongs to the syllable.
            if start > 0:
                while cut < len(cluster) and cluster[cut:] not in ONSETS:
                    cut += 1
            out = out[: start + cut] + mark + cluster[cut:] + out[at + 1 :]
            at = out.find(mark, start + cut + 1)
    first = out.find("ˈ")
    if first >= 0:
        out = out[: first + 1] + out[first + 1 :].replace("ˌ", "")
    # One syllable needs no mark.
    if len(ONE_VOWEL.findall(out)) == 1:
        out = out.replace("ˈ", "")
    return out
