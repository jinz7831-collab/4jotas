"""Graba en docs/voz/ los textos nuevos y borra las grabaciones que ya no se usan. Instrucciones: guias/voz.md
Uso: python voz.py textos.json modelo.onnx carpeta_salida [parte total]"""
import json, os, re, subprocess, sys
import numpy as np
from piper_tts import PiperVoice
from piper_tts.config import SynthesisConfig

SIGLAS = {'S&P 500': 'ese an pi quinientos', 'MNQ': 'eme ene cu', 'MES': 'eme e ese', 'NQ': 'ene cu', 'ES': 'e ese', 'ETF': 'e te efe', 'CFD': 'ce efe de', 'CME': 'ce eme e',
          'ESMA': 'esma', '4 Jotas': 'Cuatro Jotas', '«': '', '»': '', 'trading': 'tréiding', 'Trading': 'Tréiding', 'spread': 'espred', 'Spread': 'Espred', 'stop loss': 'estop los', 'Stop loss': 'Estop los'}

def leer(t):
    """Convierte cifras y siglas en palabras fáciles de pronunciar."""
    t = re.sub(r'(\d)\.(?=\d{3}\b)', r'\1', t)
    t = re.sub(r'\$(\d+),(\d\d)', lambda m: ('' if m[1] == '0' else f'{m[1]} dólares') + (f"{' con ' if m[1] != '0' else ''}{int(m[2])} centavos" if int(m[2]) else ''), t)
    t = re.sub(r'\$(\d+)', lambda m: f'{m[1]} ' + ('dólar' if m[1] == '1' else 'dólares'), t)
    t = re.sub(r'(\d+),(\d+)', r'\1 coma \2', t)
    t = re.sub(r'(\d+):00', r'\1 horas', t); t = re.sub(r'(\d+):30', r'\1 y media', t)
    t = t.replace(' %', ' por ciento').replace('×', 'por').replace(' = ', ' igual a ')
    for a, b in SIGLAS.items(): t = re.sub(r'(?<!\w)' + re.escape(a) + r'(?!\w)' if a.isalnum() else re.escape(a), b, t)
    return t

if __name__ == '__main__':
    archivo, modelo, salida = sys.argv[1:4]; parte, total = map(int, sys.argv[4:6]) if len(sys.argv) > 5 else (0, 1)
    textos = json.load(open(archivo, encoding='utf-8')); os.makedirs(salida, exist_ok=True)
    if parte == 0:
        for f in os.listdir(salida):
            if f.endswith('.mp3') and f[:-4] not in textos: os.remove(os.path.join(salida, f))
    voz = PiperVoice.load(modelo); r = voz.config.sample_rate
    for k, t in list(textos.items())[parte::total]:
        destino = os.path.join(salida, k + '.mp3')
        if os.path.exists(destino): continue
        a = np.concatenate([c.audio_float_array for c in voz.synthesize(leer(t), SynthesisConfig(length_scale=1.06, noise_scale=.5, noise_w_scale=.333))])
        filtro = f'asetrate={int(r * .96)},aresample=44100,highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=4,acompressor=threshold=-20dB:ratio=3,aecho=0.9:0.4:22:0.12,loudnorm=I=-16:TP=-1.5'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-af', filtro, '-ar', '24000', '-b:a', '48k', destino], input=(a / np.abs(a).max() * .85).astype('float32').tobytes(), check=True)
