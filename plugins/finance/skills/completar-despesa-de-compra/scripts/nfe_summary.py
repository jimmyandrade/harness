"""Print the issuer, the recipient and the totals of one or more NF-e XML files."""
import sys
import xml.etree.ElementTree as ET

NS = {"n": "http://www.portalfiscal.inf.br/nfe"}


def _text(node, path):
    found = node.find(path, NS)
    return found.text if found is not None else None


def summarize(path):
    root = ET.parse(path).getroot()
    info = root.find("n:NFe/n:infNFe", NS)
    items = []
    for det in info.findall("n:det", NS):
        prod = det.find("n:prod", NS)
        items.append({k: _text(prod, "n:" + k) for k in ("xProd", "qCom", "vUnCom", "vProd", "vFrete", "vDesc")})
    totals = {k: _text(info, "n:total/n:ICMSTot/n:" + k) for k in ("vProd", "vFrete", "vDesc", "vOutro", "vNF")}
    return {
        "key": info.get("Id"),
        "issued_at": _text(info, "n:ide/n:dhEmi"),
        "issuer_cnpj": _text(info, "n:emit/n:CNPJ"),
        "issuer_name": _text(info, "n:emit/n:xNome"),
        "issuer_state": _text(info, "n:emit/n:enderEmit/n:UF"),
        "recipient_name": _text(info, "n:dest/n:xNome"),
        "items": items,
        "totals": totals,
        "payments": [(_text(p, "n:tPag"), _text(p, "n:vPag")) for p in info.findall("n:pag/n:detPag", NS)],
    }


def main(argv):
    if not argv:
        print("usage: nfe_summary.py <nfe.xml>...", file=sys.stderr)
        return 2
    grand = 0.0
    for path in argv:
        s = summarize(path)
        print(path)
        print("  issuer: %s, CNPJ %s, %s" % (s["issuer_name"], s["issuer_cnpj"], s["issuer_state"]))
        print("  recipient: %s, issued %s" % (s["recipient_name"], s["issued_at"]))
        for it in s["items"]:
            print("  item: %s x %s at %s = %s" % (it["xProd"], it["qCom"], it["vUnCom"], it["vProd"]))
        print("  totals: %s" % s["totals"])
        print("  payments (type, value): %s" % s["payments"])
        grand += float(s["totals"]["vNF"] or 0)
    if len(argv) > 1:
        print("sum of vNF: %.2f" % grand)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
