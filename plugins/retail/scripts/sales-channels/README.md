# sales-channels

One adapter per sales channel, behind the port of `port.js`. `publicar-produto-fisico` and the skill of each channel use them. An adapter loads `port.js` from its own folder, so the files stay together.

- `mercado-pago.js` runs in the page of the panel. `blackzap.js` and `shopify.js` also run from the command line, with `node`.
- `contract.test.js` runs every adapter against a fake channel.
- Test: `node --test plugins/retail/scripts/sales-channels/*.test.js`.
