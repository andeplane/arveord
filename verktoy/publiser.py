#!/usr/bin/env python3
"""Publiser docs/ fra siste commit på main med én atomisk Git-push."""

from pathlib import Path
import subprocess
import sys

ROT = Path(__file__).resolve().parents[1]


def git(*args):
    """Kjør Git fra prosjektroten. La Git vise feil og meldinger fra serveren."""
    return subprocess.run(
        ["git", *args], cwd=ROT, stdout=subprocess.PIPE, check=True
    ).stdout.decode("utf-8", errors="replace").strip()


def sjekk_lokalt():
    if git("branch", "--show-current") != "main":
        sys.exit("Avbrutt. Sjekk ut den lokale grenen main før publisering.")
    if git("status", "--porcelain=v1", "--untracked-files=all", "--ignore-submodules=none"):
        sys.exit("Avbrutt. Arbeidstreet har endringer utenfor en commit. Se git status og lag en commit først.")
    return git("rev-parse", "--verify", "HEAD")


def publiser():
    if Path(git("rev-parse", "--show-toplevel")).resolve() != ROT:
        sys.exit("Avbrutt. Verktøyet må ligge i verktoy/ i prosjektroten.")

    lokal = sjekk_lokalt()
    git("fetch", "--atomic", "--no-tags", "origin",
        "refs/heads/main:refs/remotes/origin/main",
        "refs/heads/gh-pages:refs/remotes/origin/gh-pages")
    hovedgren = git("rev-parse", "--verify", "refs/remotes/origin/main")
    sider = git("rev-parse", "--verify", "refs/remotes/origin/gh-pages")

    try:
        git("merge-base", "--is-ancestor", hovedgren, lokal)
    except subprocess.CalledProcessError as feil:
        if feil.returncode != 1:
            raise
        sys.exit("Avbrutt. Lokal main mangler endringer fra origin/main. Hent dem inn først.")

    # Bruk faste objekt-ID-er for innholdet, forelderen og begge målgrenene.
    innhold = git("rev-parse", "--verify", f"{lokal}:docs")
    if git("cat-file", "-t", innhold) != "tree":
        sys.exit("Avbrutt. docs/ må være en mappe i siste commit på main.")
    if innhold == git("rev-parse", "--verify", f"{sider}^{{tree}}"):
        print("docs/ er allerede publisert. Ingen grener ble sendt til origin.")
        return

    ny = git("commit-tree", innhold, "-p", sider,
             "-m", f"Publiser Arveord fra docs/ ved {lokal[:12]}")
    if sjekk_lokalt() != lokal:
        sys.exit("Avbrutt. Lokal main ble endret underveis. Kjør verktøyet på nytt.")
    git("push", "--atomic", "--no-follow-tags", "origin",
        f"{lokal}:refs/heads/main", f"{ny}:refs/heads/gh-pages")
    print(f"Publisert til origin. main {lokal[:12]} og gh-pages {ny[:12]}.")


if __name__ == "__main__":
    if len(sys.argv) != 1:
        sys.exit("Bruk: python3 verktoy/publiser.py")
    try:
        publiser()
    except FileNotFoundError:
        sys.exit("Avbrutt. Fant ikke Git. Kontroller at Git er installert.")
    except subprocess.CalledProcessError as feil:
        sys.exit(f"Avbrutt. git {feil.cmd[1]} feilet med kode {feil.returncode}. Se meldingen ovenfor.")
