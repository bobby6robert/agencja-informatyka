# Generuje tresc/klasa1/gra/praktyka-zrodla.js: wymiary + miniatura (szara, 96 px szer.) plikow z pliki-do-cwiczen.
# Uzywane do automatycznej kontroli cwiczen praktycznych (praktyka.js). Uruchom: python narzedzia/sygnatury_zrodel.py
import base64, json, os
from PIL import Image
KAT = os.path.join(os.path.dirname(__file__), '..', 'tresc', 'klasa1')
PL = os.path.join(KAT, 'pliki-do-cwiczen')
out = {}
for f in sorted(os.listdir(PL)):
    if not f.lower().endswith('.jpg'): continue
    im = Image.open(os.path.join(PL, f)).convert('L'); w, h = im.size
    tw = 96; th = max(8, round(h * tw / w))
    t = im.resize((tw, th), Image.LANCZOS)
    out[f] = {'w': w, 'h': h, 'tw': tw, 'th': th, 'kb': round(os.path.getsize(os.path.join(PL, f)) / 1024), 't': base64.b64encode(t.tobytes()).decode()}
RETUSZ = ['pekniecia.jpg', 'koszula.jpg', 'plamy.jpg', 'wycieczka.jpg', 'uszkodzone.jpg', 'ogrody.jpg']   # wieksza miniatura (192 px) do wykrywania drobnych zmian
for f in RETUSZ:
    im = Image.open(os.path.join(PL, f)).convert('L'); t2 = im.resize((192, max(8, round(im.size[1] * 192 / im.size[0]))), Image.LANCZOS)
    out[f].update({'tw2': 192, 'th2': t2.size[1], 't2': base64.b64encode(t2.tobytes()).decode()})
js = '/* PLIK GENEROWANY (narzedzia/sygnatury_zrodel.py) - nie edytuj recznie. */\nwindow.PRAKTYKA_ZRODLA = ' + json.dumps(out, separators=(',', ':')) + ';\n'
open(os.path.join(KAT, 'gra', 'praktyka-zrodla.js'), 'w', encoding='utf8').write(js)
print(len(out), 'plikow,', len(js) // 1024, 'KB')
