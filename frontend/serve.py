"""Serve the Doctor Ji catalog explorer locally."""
import argparse
import csv
import json
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

FRONTEND = Path(__file__).resolve().parent
SITE_FILES = ("index.html", "style.css", "app.js", "chat.html", "chat.js", "chat-topics.js")


def load_catalog():
    catalog = {}
    path = FRONTEND.parent / "drugs_for_common_treatments-1.csv"
    with path.open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            condition = row["medical_condition"].strip()
            name = row["drug_name"].strip()
            if not condition or not name:
                continue
            entries = catalog.setdefault(condition, {})
            entries.setdefault(name, {
                "name": name,
                "access": row["rx_otc"],
                "url": row["drug_link"],
            })
    return {
        key: sorted(entries.values(), key=lambda item: item["name"])
        for key, entries in sorted(catalog.items())
    }


class CatalogHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlsplit(self.path).path != "/catalog.json":
            return super().do_GET()
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(self.catalog)))
        self.end_headers()
        self.wfile.write(self.catalog)


def build_site(destination, catalog):
    destination.mkdir(parents=True, exist_ok=True)
    for name in SITE_FILES:
        shutil.copyfile(FRONTEND / name, destination / name)
    (destination / "catalog.json").write_bytes(catalog)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", type=Path, metavar="DIRECTORY", help="Export a static site")
    args = parser.parse_args()
    catalog = json.dumps(load_catalog()).encode()
    if args.build is not None:
        build_site(args.build, catalog)
        return

    CatalogHandler.catalog = catalog
    handler = partial(CatalogHandler, directory=str(FRONTEND))
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print("Doctor Ji is available at http://127.0.0.1:8000", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
