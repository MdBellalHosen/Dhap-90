# Anek Wide

Two files cut from Anek Latin and Anek Bangla (Ek Type, SIL Open Font License 1.1, in `OFL.txt`).
They hold one style only, weight 740 and width 118, so headings cost 78 KB instead of 560 KB.

Made with fontTools from the files of `@fontsource-variable/anek-latin` and `@fontsource-variable/anek-bangla`:

```python
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

font = instancer.instantiateVariableFont(TTFont("anek-bangla-bengali-wdth-normal.woff2"), {"wdth": 118, "wght": 740})
font.flavor = "woff2"
font.save("anek-wide-bengali.woff2")
```
