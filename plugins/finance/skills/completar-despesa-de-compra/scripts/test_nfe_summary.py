import os
import tempfile
import unittest

import nfe_summary

XML = """<?xml version="1.0" encoding="UTF-8"?>
<nfeProc xmlns="http://www.portalfiscal.inf.br/nfe"><NFe><infNFe Id="NFe1" versao="4.00">
<ide><dhEmi>2026-01-02T10:00:00-03:00</dhEmi></ide>
<emit><CNPJ>11111111000111</CNPJ><xNome>EXAMPLE LTDA</xNome><enderEmit><UF>SP</UF></enderEmit></emit>
<dest><xNome>Fulana Exemplo</xNome></dest>
<det nItem="1"><prod><xProd>item</xProd><qCom>2</qCom><vUnCom>10.0000</vUnCom><vProd>20.00</vProd></prod></det>
<total><ICMSTot><vProd>20.00</vProd><vFrete>0.00</vFrete><vDesc>0.00</vDesc><vOutro>0.00</vOutro><vNF>20.00</vNF></ICMSTot></total>
<pag><detPag><tPag>03</tPag><vPag>20.00</vPag></detPag></pag>
</infNFe></NFe></nfeProc>"""


class SummarizeTest(unittest.TestCase):
    def setUp(self):
        handle, self.path = tempfile.mkstemp(suffix=".xml")
        with os.fdopen(handle, "w", encoding="utf-8") as f:
            f.write(XML)

    def tearDown(self):
        os.remove(self.path)

    def test_reads_issuer_recipient_and_totals(self):
        s = nfe_summary.summarize(self.path)
        self.assertEqual(s["issuer_cnpj"], "11111111000111")
        self.assertEqual(s["recipient_name"], "Fulana Exemplo")
        self.assertEqual(s["totals"]["vNF"], "20.00")
        self.assertEqual(s["payments"], [("03", "20.00")])

    def test_no_arguments_exit_code(self):
        self.assertEqual(nfe_summary.main([]), 2)


if __name__ == "__main__":
    unittest.main()
