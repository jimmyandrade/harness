// Runs in the page of the Meta Sharing Debugger, opened at /tools/debug/?q=<encoded address of the page>.
// `scrape()` asks Meta to read the page again; the page reloads, so call `read()` after it settles.
// The labels are the ones of the page in Portuguese and in English. It never logs in.
window.metaDebugger = {
  scrape() {
    const document = window.document;
    if (/Entre no Facebook|Log in to Facebook|must be logged in/i.test(document.body.innerText)) return { status: "login" };
    const labels = /^(Buscar informações novas|Extrair novamente|Fetch new information|Scrape Again)$/i;
    const button = [...document.querySelectorAll("button, a[role=button]")].find((element) => labels.test(element.innerText.trim()));
    if (!button) return { status: "no-button" };
    button.click();
    return { status: "clicked" };
  },
  read() {
    const document = window.document;
    const code = document.body.innerText.match(/(?:Código da resposta|Response Code)\s*(\d{3})/i);
    const images = [...document.images].filter((image) => image.naturalWidth >= 300).map((image) => [image.naturalWidth, image.naturalHeight]);
    return { status: "read", code: code ? Number(code[1]) : null, images };
  },
};
