"""Convierte cifras y siglas en palabras fáciles de pronunciar."""
import re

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
