"""Graba la voz de Jota con ElevenLabs. La clave NUNCA se escribe aquí ni en el proyecto: se lee de ELEVENLABS_API_KEY.
Uso: python voz-eleven.py textos.json ID_DE_LA_VOZ carpeta_salida [máximo_de_caracteres]"""
import json, os, subprocess, sys, urllib.error, urllib.request
from voz_texto import leer

archivo, voz, salida = sys.argv[1:4]; tope = int(sys.argv[4]) if len(sys.argv) > 4 else 10**9
os.makedirs(salida, exist_ok=True); usados = 0
for k, t in json.load(open(archivo, encoding='utf-8')).items():
    destino = os.path.join(salida, k + '.mp3')
    if os.path.exists(destino): continue
    texto = leer(t)
    if usados + len(texto) > tope: break
    datos = json.dumps({'text': texto, 'model_id': 'eleven_multilingual_v2'}).encode()
    r = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voz}?output_format=mp3_44100_128', datos, {'Content-Type': 'application/json', 'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'la-pone-el-entorno')})
    try: audio = urllib.request.urlopen(r, timeout=90).read()
    except urllib.error.HTTPError as e: sys.exit(f'ElevenLabs respondió {e.code}: {e.read()[:300]!r}. Caracteres usados: {usados}')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', destino], input=audio, check=True)
    usados += len(texto)
print('Caracteres usados:', usados)
