// @ts-check
// Runs in the Bydoor portal page of the condominium, already signed in. The form and the list live inside an iframe.
// Send this file once per page load through the browser tool's JavaScript call; it installs `window.bydoorOccurrence`.
//   bydoorOccurrence.fill({ subject: "…", type: "Dúvida", description: "…" })
//   bydoorOccurrence.read()   // on the new occurrence form
//   bydoorOccurrence.list()   // on the list of occurrences, one page at a time
// It never opens the occurrence: that click comes after the person approves the form.

(() => {
  const PREFIX = "ctl00_content_frmLayoutInfo_";
  const FILE = /^[^\n:]+\.(?:jpe?g|gif|rtf|txt|png|docx?|pdf|xlsx?|pptx?|zip|rar|html?|xps|gzip|bmp|dotx?|mp4)$/gim;

  /** The window of the iframe that shows the given portal page. @param {string} page @returns {any} */
  function frameOf(page) {
    const frames = [...window.document.querySelectorAll("iframe")].map((frame) => {
      try {
        return /** @type {any} */ (frame).contentWindow?.location.pathname.endsWith(`/${page}`) ? frame.contentWindow : null;
      } catch {
        return null; // An iframe of another site cannot be read.
      }
    });
    return frames.find(Boolean) ?? null;
  }

  /** @param {any} frame @param {string} name */
  const control = (frame, name) => frame.ASPx.GetControlCollection().Get(PREFIX + name);

  function read() {
    const frame = frameOf("newoccurrence.aspx");
    if (!frame) return { status: "no-form" };
    return {
      status: "form",
      unit: control(frame, "cmbBlockUnit").GetText(),
      subject: control(frame, "txSubjectNew").GetText(),
      type: control(frame, "AspxComboOccurrenceTypeNew").GetText(),
      description: control(frame, "meDescription").GetText(),
      files: (frame.document.body.innerText.match(FILE) ?? []).map((/** @type {string} */ name) => name.trim()),
    };
  }

  /** @param {{ subject: string, type: string, description: string }} fields */
  function fill({ subject, type, description }) {
    const frame = frameOf("newoccurrence.aspx");
    if (!frame) return { status: "no-form" };
    const combo = control(frame, "AspxComboOccurrenceTypeNew");
    const types = Array.from({ length: combo.GetItemCount() }, (_, index) => combo.GetItem(index).text);
    if (!type || !types.includes(type)) return { status: "unknown-type", types: types.filter(Boolean) };
    control(frame, "txSubjectNew").SetText(subject);
    combo.SetSelectedIndex(types.indexOf(type));
    control(frame, "meDescription").SetText(description);
    return read();
  }

  function list() {
    const frame = frameOf("occurrence.aspx");
    if (!frame) return { status: "no-list" };
    const rows = frame.document.body.innerText.matchAll(/^\s*(\d{4}(?:\.\d{3}){3}) - ([^\n]+)\n\s*([^\n]+)/gm);
    return { status: "list", occurrences: [...rows].map(([, protocol, subject, state]) => ({ protocol, subject: subject.trim(), state: state.trim() })) };
  }

  /** @type {any} */ (window).bydoorOccurrence = { fill, read, list };
})();
