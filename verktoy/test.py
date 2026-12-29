#!/usr/bin/env python3
"""Kjør med python3 verktoy/test.py [https://andeplane.github.io/arveord/].

Krever Python 3, Playwright og Chromium. Installer med
python3 -m pip install playwright og python3 -m playwright install chromium.
Uten nettadresse bruker testen docs/ på en midlertidig lokal server.
"""

import argparse
from contextlib import contextmanager
from datetime import date, timedelta
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def nettsted(url):
    if url:
        parts = urlsplit(url)
        if parts.scheme not in ("http", "https") or not parts.netloc or parts.query or parts.fragment:
            raise SystemExit("Bruk en full nettadresse uten parametre eller anker.")
        yield url.rstrip("/") + "/"
        return

    docs = Path(__file__).resolve().parents[1] / "docs"
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(docs))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/"
        finally:
            server.shutdown()
            thread.join()


def bredde(page, trinn):
    page.evaluate("document.fonts.ready")
    ekstra = page.evaluate("document.documentElement.scrollWidth - innerWidth")
    assert ekstra <= 0, f"{trinn} stikker {ekstra} px utenfor skjermen"


def forside(page, base):
    page.goto(base)
    expect(page.locator("h1")).to_be_visible()
    bredde(page, "Forsiden")
    expect(page.locator(".mock a")).to_have_attribute("href", "utgave.html")
    expect(page.locator('footer a[href^="familieboka.pdf"]')).to_be_visible()
    page.locator(".intro a.btn").click()
    expect(page.locator("#jump option")).to_have_count(48)
    page.select_option("#jump", "8")
    page.locator("#next").click()
    expect(page.locator('section[id="9"]' if page.viewport_size["width"] < 1200 else 'section[id="10"]')).to_be_visible()
    page.select_option("#jump", "48")
    expect(page.locator('section[id="48"]')).to_be_visible()
    page.goto(base)
    meny = page.locator(".burger")
    if meny.is_visible():
        meny.click()
        expect(meny).to_have_attribute("aria-expanded", "true")
        bredde(page, "Menyen")
    page.locator('#menu a[href="#familien"]').click()
    expect(page).to_have_url(base + "#familien")
    page.select_option("#view", "0")
    expect(page.locator('[data-id="2"]')).to_contain_text("Datterdatter")
    page.locator('[data-id="1"]').click()
    expect(page.locator("#life a")).to_have_attribute("href", "utgave.html#24")
    page.locator("#life a").click()
    expect(page.locator('section[id="24"]')).to_be_visible()
    bredde(page, "Prøveboka")
    page.go_back()

    page.locator("#ask").click()
    bredde(page, "Gaveplanleggeren")
    page.locator("#n").press("Home")
    for _ in range(4):
        page.locator("#n").press("ArrowRight")
    expect(page.locator("#share")).to_have_text("5 givere · 2 980 kr per person")
    gave = (date.today() + timedelta(days=84)).isoformat()
    page.fill("#gift", gave)
    expect(page.locator("#date")).to_contain_text("Planlegg oppstart")
    page.locator("#plan-order").click()
    expect(page).to_have_url(base + "bestill.html")
    return gave


def bestilling(page, gave):
    expect(page.locator("#family-title")).to_contain_text("Hvor begynner")
    bredde(page, "Familie")
    page.locator('#family label:has([value="helga"])').click()
    expect(page.locator("#story")).to_contain_text("Helga")
    page.locator("#next").click()
    expect(page.locator("#givers")).to_have_value("5")
    page.locator('[data-control="copies"][data-delta="1"]').click()
    expect(page.locator("#split")).to_have_text("5 givere · 3 278 kr hver")
    bredde(page, "Gave")
    page.locator("#next").click()
    expect(page.locator("#date")).to_have_value(gave)
    page.fill("#zip", "123")
    page.locator("#next").click()
    expect(page.locator("#zip")).to_have_attribute("aria-invalid", "true")
    bredde(page, "Levering med validering")
    page.fill("#zip", "0000")
    page.locator("#next").click()
    expect(page.locator("#checkout-total")).to_contain_text("16 390 kr")
    expect(page.locator("#family-info")).to_contain_text("Helga Vikedal")
    bredde(page, "Oppsummering")
    expect(page.locator("#confirm")).to_contain_text("Opprett bokprosjekt · 0 kr")
    page.locator("#confirm").click()
    expect(page.locator("#receipt-info dd").last).to_have_text("0 kr")
    expect(page.locator("#project-link")).to_have_attribute("href", "prosjekt.html")
    assert "ingrid.vikedal@example.com" not in page.evaluate("JSON.stringify(sessionStorage)")
    bredde(page, "Bestillingsoversikt")


def familie(page, base):
    page.goto(base)
    page.locator('#familien a[href="familie.html"]').click()
    expect(page.locator("#viewer")).to_have_value("helga")
    expect(page.locator("#profile h2")).to_have_text("Helga Vikedal")
    page.select_option("#viewer", "liv")
    expect(page.locator('#branch [data-person="marta"]')).to_contain_text("Mormor")
    for selector, expected in [("#places", [14, 27, 35]), ("#sources", [5, 14, 27, 35]), ("#album", [24, 34, 12, 7])]:
        links = page.locator(selector + " a.text").evaluate_all("links => links.map(a => a.getAttribute('href'))")
        assert links == [f"utgave.html#{n}" for n in expected], links
    for tab in ("places", "sources", "album"):
        page.locator(f'[data-tab="{tab}"]').click()
        expect(page.locator("#" + tab)).to_be_visible()
        bredde(page, tab)
    page.locator('#album [data-photo="0"]').click()
    expect(page.locator("#photo img")).to_be_visible()
    page.locator("#photo .x").click()
    expect(page.locator("#album article")).to_have_count(4)
    expect(page.locator("#sources .aviskilde")).to_have_count(2)
    page.locator('#album article').first.locator('[data-person="marta"]').click()
    expect(page.locator("#profile h2")).to_have_text("Marta Vikedal")
    bredde(page, "Familietre")
    page.evaluate("history.replaceState(null, '', '?test=demo#del')")
    page.locator("#share").click()
    expect(page.locator("#url")).to_have_value(base + "familie.html")
    page.select_option("#permission", label="Kan bidra")
    page.locator("#invite").click()
    expect(page.locator("#guests")).to_contain_text("Kan bidra")
    bredde(page, "Deling")
    page.locator("#guests [data-remove]").click()
    expect(page.locator("#guests")).to_contain_text("Ingen gjester")
    page.locator("#access .x").click()
    with page.expect_download() as fil:
        page.locator("#gedcom").click()
    tekst = fil.value.path().read_text(encoding="utf8")
    assert tekst.count(" INDI") == 3 and tekst.count(" FAM\n") == 2
    assert tekst.strip().endswith("0 TRLR") and "Helga /Vikedal/" in tekst


def utklipp(page, base):
    for bok, sider in (("bok", (4, 7)), ("utgave", (14, 35))):
        for side, aar, ordet in zip(sider, (1926, 1962), ("Sykursus", "postrommet")):
            page.goto(f"{base}{bok}.html#{side}")
            ny_side = 14 if aar == 1926 else 35
            expect(page).to_have_url(f"{base}utgave.html#{ny_side}")
            expect(page.locator("#jump option")).to_have_count(48)
            figur = page.locator(f'section[id="{ny_side}"] .utklipp')
            expect(figur).to_be_visible()
            expect(figur.locator(".zoom")).to_have_attribute("href", f"assets/avis-{aar}.jpg")
            assert figur.locator("img").evaluate("async img => {await img.decode();return img.naturalWidth}") > 1000
            figur.locator("summary").click()
            expect(figur.locator("details h3")).to_contain_text(ordet)
            bredde(page, f"Avskrift {aar} i {bok}")


def sjekk(browser, base, width):
    mobil = width < 600
    context = browser.new_context(
        viewport={"width": width, "height": 844 if mobil else 960},
        is_mobile=mobil, has_touch=mobil, service_workers="block",
    )
    feil = []

    def bare_les(route):
        req = route.request
        if req.method in ("GET", "HEAD") and req.url.startswith(base):
            route.continue_()
        else:
            feil.append(f"Blokkert nettverkskall ({req.method})")
            route.abort()

    context.route("**/*", bare_les)
    page = context.new_page()
    page.set_default_timeout(12000)
    page.on("pageerror", lambda error: feil.append(str(error)))
    page.on("response", lambda r: feil.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    try:
        gave = forside(page, base)
        bestilling(page, gave)
        familie(page, base)
        utklipp(page, base)
        assert not feil, feil
        print(f"{width} px · Forside, gaveplanlegger, bestilling, familiearkiv og avisutklipp OK")
    finally:
        context.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?")
    with nettsted(parser.parse_args().url) as base, sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=which("chromium"))
        try:
            for width in (320, 390, 1440):
                sjekk(browser, base, width)
        finally:
            browser.close()
