"""Busca cursos gratuitos de dados em feeds RSS e grava noticias.json.
Roda sozinho no GitHub Actions; usa só a biblioteca padrão."""
import json, re, unicodedata, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

SAIDA = Path(__file__).with_name("noticias.json")
BUSCAS = ["curso gratuito dados", "curso gratuito python", "curso gratuito inteligência artificial",
          "curso gratuito programação", "curso gratuito power bi"]
SITES = {"Hora Brasil": "https://www.horabrasil.com.br/", "InfoEducação": "https://infoeducacao.com.br/"}
# A ordem importa: a primeira área que combinar vence.
AREAS = [
    ("Engenharia de Dados", r"engenharia de dados|data engineer|big data|pipeline|data warehouse"),
    ("SQL e Banco", r"\bsql\b|banco de dados|mysql|postgres"),
    ("Python", r"python"),
    ("Análise de Dados", r"analise de dados|analista de dados|ciencia de dados|power ?bi|estatistica|\bexcel\b|\bdados\b"),
    ("IA", r"inteligencia artificial|\bia\b|machine learning|aprendizado de maquina"),
    ("Programação", r"programacao|desenvolvimento web|software|\bcloud\b|computacao em nuvem"),
]
GRATIS = r"gratuit|gratis|de graca|\bfree\b"

def limpar(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if not unicodedata.combining(c))

def ler(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (dash-estudos)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return ET.fromstring(r.read(3_000_000))

def coletar(url, fonte, exigir_gratis):
    for item in ler(url).iter("item"):
        titulo = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        texto = limpar(titulo)
        area = next((n for n, p in AREAS if re.search(p, texto)), None)
        if not area or not link.startswith("http"):
            continue
        if exigir_gratis and not re.search(GRATIS, texto):
            continue
        try:
            data = parsedate_to_datetime(item.findtext("pubDate")).date().isoformat()
        except (TypeError, ValueError):
            continue
        yield {"titulo": titulo, "link": link, "data": data, "fonte": fonte, "area": area}

def main():
    antigos = json.loads(SAIDA.read_text(encoding="utf-8")) if SAIDA.exists() else {"itens": []}
    achados = {i["link"]: i for i in antigos["itens"]}
    fontes = [(base + "?" + urllib.parse.urlencode({"s": b, "feed": "rss2"}), nome, True)
              for nome, base in SITES.items() for b in BUSCAS]
    fontes.append(("https://blog.dsacademy.com.br/feed/", "Blog DSA (artigos)", False))
    ok = 0
    for url, nome, gratis in fontes:
        try:
            for i in coletar(url, nome, gratis):
                achados[i["link"]] = i
            ok += 1
        except Exception as e:  # um site fora do ar não derruba os outros
            print(f"falhou {url}: {e}")
    if not ok:
        raise SystemExit("Nenhuma fonte respondeu")
    agora = datetime.now(timezone.utc)
    corte = (agora - timedelta(days=45)).date().isoformat()
    itens = sorted((i for i in achados.values() if i["data"] >= corte), key=lambda i: i["data"], reverse=True)[:80]
    SAIDA.write_text(json.dumps({"atualizado": agora.strftime("%Y-%m-%dT%H:%M:%SZ"), "itens": itens},
                                ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(itens)} itens de {ok}/{len(fontes)} fontes")

if __name__ == "__main__":
    main()
