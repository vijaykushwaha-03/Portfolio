"""Refresh the static evidence index. Requires pypdf and beautifulsoup4."""
import json
import re
import base64
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup, Tag
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
PDF = "assets/Vijay_Kushwaha_AI_ML_Resume.pdf"
OWNER = "vijaykushwaha-03"


def passage(kind, title, body, url):
    return dict(kind=kind, title=title.strip(), text=" ".join(body.split()), url=url)


def portfolio():
    page = BeautifulSoup((ROOT / "index.html").read_text(encoding="utf-8"), "html.parser")
    main = page.main
    for tag in main.select("svg, button, script, style, .repo-card__top, .dossier__meta, .cert-card__top, .ledger__period"):
        tag.decompose()
    title, url, parts = "Portfolio overview", "#main-content", []
    for node in main.descendants:
        if isinstance(node, Tag) and node.name in {"h1", "h2", "h3", "h4"}:
            if parts:
                yield passage("portfolio", title, " ".join(parts), url)
            title = node.get_text(" ", strip=True)
            section = node.find_parent(id=True)
            link = node.find_parent("a", href=True)
            url = link["href"] if link else "#" + section["id"]
            parts = []
        elif not isinstance(node, Tag) and node.__class__.__name__ != "Comment" and node.strip():
            if node.parent.name not in {"h1", "h2", "h3", "h4"}:
                parts.append(node.strip())
    if parts:
        yield passage("portfolio", title, " ".join(parts), url)


def resume():
    for number, page in enumerate(PdfReader(ROOT / PDF).pages, 1):
        title, parts = "Profile", []
        for line in page.extract_text().splitlines():
            line = line.strip()
            if not line:
                continue
            heading = (line.isupper() and len(line) < 60 or line == "Education" or
                       re.match(r"^(Storm AI|DiversAbilities|Flow CFO|Associate JR|Software Engineer Trainee)", line))
            if heading:
                if parts:
                    yield passage("resume", title, " ".join(parts), f"{PDF}#page={number}")
                title, parts = line, []
            else:
                parts.append(line)
        if parts:
            yield passage("resume", title, " ".join(parts), f"{PDF}#page={number}")


def repositories():
    html = BeautifulSoup((ROOT / "index.html").read_text(encoding="utf-8"), "html.parser")
    featured = {a["href"].lower().rstrip("/") for a in html.select("a.repo-card[href]")}
    page = 1
    while True:
        request = Request(f"https://api.github.com/users/{OWNER}/repos?type=owner&sort=full_name&per_page=100&page={page}",
                          headers={"User-Agent": "portfolio-index"})
        with urlopen(request, timeout=30) as response:
            repos = json.load(response)
        for repo in repos:
            details = [repo["description"] or ""]
            if repo["language"]:
                details.append("Primary language: " + repo["language"] + ".")
            details.extend(repo["topics"])
            if repo["fork"]:
                details.append("Forked repository.")
            yield passage("github", repo["name"], " ".join(details), repo["html_url"])
            if repo["html_url"].lower() in featured:
                yield from readme(repo)
        if len(repos) < 100:
            return
        page += 1


def readme(repo):
    request = Request(repo["url"] + "/readme", headers={"User-Agent": "portfolio-index"})
    try:
        with urlopen(request, timeout=30) as response:
            data = json.load(response)
    except HTTPError as error:
        if error.code == 404:
            return
        raise
    raw = base64.b64decode(data["content"]).decode("utf-8", errors="replace")
    raw = re.sub(r"```[\s\S]*?```|<!--.*?-->|!\[[^\]]*\]\([^)]*\)", "", raw, flags=re.S)
    for section in re.split(r"(?m)^#{1,4}\s+", raw):
        heading, _, body = section.partition("\n")
        if not re.search(r"feature|overview|architecture|workflow|pipeline|system|about", heading, re.I):
            continue
        body = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", body)
        body = re.sub(r"<[^>]+>|[*`#]", "", body)
        paragraphs = [line.strip(" |->") for line in body.splitlines() if len(line.strip()) > 35]
        for start in range(0, min(len(paragraphs), 12), 3):
            yield passage("github", f"{repo['name']} · {heading.strip()}", " ".join(paragraphs[start:start+3])[:1200], data["html_url"])


if __name__ == "__main__":
    records = [*portfolio(), *resume(), *repositories()]
    dest = ROOT / "js/evidence.js"
    tmp = dest.with_suffix(".tmp")
    tmp.write_text("globalThis.portfolioEvidence = " + json.dumps(records, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    tmp.replace(dest)
    for kind in ("portfolio", "resume", "github"):
        print(kind, sum(row["kind"] == kind for row in records))
