"""Kjør med python3 test_lag_tre.py. Alle data er syntetiske."""

import json
from html import unescape
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


PROGRAM = Path(__file__).with_name("lag_tre.py")


def ledd(n, kilde="A", status="dokumentert"):
    return {"id": str(n), "status": status, "kilder": [kilde]}


def tre(dybde=1):
    personer = []
    for n in range(1, 2 ** (dybde + 1)):
        person = {"id": str(n), "navn": f"Navn_{n:03d}"}
        if n < 2 ** dybde:
            person.update(far=ledd(n * 2), mor=ledd(n * 2 + 1))
        personer.append(person)
    return {
        "start": "1", "personer": personer,
        "kilder": [
            {"id": "A", "type": "arkiv", "referanse": "Bok 1", "funn": "Foreldre oppgitt"},
            {"id": "F", "type": "familie", "referanse": "Samtale", "funn": "Mor nevnt"},
        ],
    }


class TestTre(unittest.TestCase):
    def kjor(self, data, gyldig=True):
        with TemporaryDirectory() as mappe:
            kilde = Path(mappe) / "tre.json"
            side = kilde.with_suffix(".html")
            kilde.write_text(json.dumps(data), encoding="utf-8")
            svar = subprocess.run([sys.executable, str(PROGRAM), str(kilde), str(side)],
                                  capture_output=True, text=True, timeout=10)
            if gyldig:
                self.assertEqual(svar.returncode, 0, svar.stderr)
                return side.read_text(encoding="utf-8")
            self.assertNotEqual(svar.returncode, 0)
            self.assertTrue(svar.stderr.strip())
            self.assertNotIn("Traceback", svar.stderr)
            self.assertFalse(side.exists())

    def synlig(self, data):
        return " ".join(unescape(re.sub("<[^>]*>", " ", self.kjor(data))).split())

    def test_standard_er_fem_ledd(self):
        tekst = self.synlig(tre(6))
        self.assertEqual(set(re.findall(r"Navn_\d+", tekst)),
                         {f"Navn_{n:03d}" for n in range(1, 64)})
        for rolle in ("Mormor", "Morfar", "Farmor", "Farfar", "Tipptippoldefar"):
            self.assertIn(rolle, tekst)
        for antall in (2, 4, 8, 16, 32):
            self.assertIn(f"{antall} av {antall}", tekst)

    def test_gren_avgrenser_bare_forste_ledd(self):
        for gren, valg in (("mor", {1, 3, 6, 7}), ("far", {1, 2, 4, 5})):
            tekst = self.synlig(dict(tre(3), gren=gren, generasjoner=2))
            self.assertEqual(set(re.findall(r"Navn_\d+", tekst)),
                             {f"Navn_{n:03d}" for n in valg})

    def test_samme_ane_via_to_grener(self):
        data = dict(tre(2), generasjoner=2)
        data["personer"][2]["mor"] = ledd(5)
        data["personer"].pop()
        tekst = self.synlig(data)
        self.assertEqual(tekst.count("Navn_005"), 2)
        self.assertIn("4 av 4", tekst)
        self.assertIn("Unike personer med startpersonen · 6", tekst)
        self.assertIn("Kjente aneplasser · 6", tekst)

    def test_familie_og_fritekst(self):
        data = tre()
        data["personer"][0]["mor"] = ledd(3, "F", "familie")
        data["personer"][2]["navn"] = "Åse <b>Ø</b>"
        data["spor"] = [{"person": "2", "sporsmal": "Hvem var mor?", "neste": "Se dåpsbok"}]
        side = self.kjor(data)
        self.assertNotIn("<b>Ø</b>", side)
        self.assertIn("Åse <b>Ø</b>", unescape(side))
        self.assertIn("Se dåpsbok", side)
        self.assertIn("Samtale", side)

    def test_avvis_ugyldige_ledd_og_kilder(self):
        for navn, endre in {
            "sirkel": lambda p, k: p[2].update(far=ledd(1)),
            "duplikat": lambda p, k: p.append(p[1]),
            "duplikatkilde": lambda p, k: k.append(k[0]),
            "ukjent person": lambda p, k: p[0].update(far=ledd(8)),
            "ukjent kilde": lambda p, k: p[0].update(kilder=["X"]),
            "ukjent leddkilde": lambda p, k: p[0].update(far=ledd(2, "X")),
            "uten leddkilde": lambda p, k: p[0]["mor"].update(kilder=[]),
            "bare familie": lambda p, k: p[0].update(kilder=["A"], mor=ledd(3, "F")),
            "uten familie": lambda p, k: p[0].update(mor=ledd(3, "A", "familie")),
            "gjetning": lambda p, k: p[0].update(mor=ledd(3, "A", "mulig")),
            "ugyldig lenke": lambda p, k: k[0].update(lenke="file:///kilde"),
        }.items():
            with self.subTest(navn=navn):
                data = tre()
                endre(data["personer"], data["kilder"])
                self.kjor(data, gyldig=False)


if __name__ == "__main__":
    unittest.main()
