// @ts-check
// The Shopify adapter of the port in port.js. The store is reached through the connected MCP, which the agent
// calls, so this file builds each GraphQL operation and reads its answer; it never holds a token.
//
// From the command line, with no browser:
//   node shopify.js plan <operation> <arguments...>   prints { query, variables } to send with the MCP
//   node shopify.js parse <operation> < answer.json    prints the result read from the MCP answer
//   node shopify.js verify '<registry json>' < answer.json   compares a read answer with the registry
// Arguments that are objects go as JSON. In a page or a test, `productAdapters.shopify.connect(execute)` takes
// a function that sends `{ query, variables }` and resolves to the GraphQL answer, and the operations run whole.

(() => {
  const scope = /** @type {any} */ (typeof window !== "undefined" ? window : globalThis);

  /**
   * @typedef {{query: string, variables: Record<string, unknown>}} Request
   * @typedef {{
   *   id: string, title: string, price: number, sku: string | null, quantity: number | null,
   *   productId: string, productTitle: string, handle: string, status: string, vendor: string | null
   * }} Item
   */

  const VARIANT_FIELDS = "id title sku price inventoryQuantity product { id title handle status vendor }";
  /** Fields read again after an update and compared with what was sent. */
  const CHECKED_FIELDS = ["price", "sku", "quantity", "status"];

  /**
   * Stops on GraphQL errors or on the user errors of a mutation payload.
   * @param {any} answer
   * @param {string} [payload] the root field of a mutation, whose `userErrors` are read
   */
  function data(answer, payload) {
    if (answer?.errors?.length) throw new Error(answer.errors.map((/** @type {any} */ e) => e.message).join("; "));
    const result = answer?.data ?? answer;
    const errors = payload ? result?.[payload]?.userErrors ?? [] : [];
    if (errors.length) throw new Error(errors.map((/** @type {any} */ e) => `${(e.field ?? []).join(".")}: ${e.message}`).join("; "));
    return result;
  }

  /**
   * The variant in the shape the port compares. Shopify answers the price as a string.
   * @param {any} variant
   * @returns {Item}
   */
  function toItem(variant) {
    return {
      id: variant.id,
      title: variant.title,
      price: Number(variant.price),
      sku: variant.sku ?? null,
      quantity: variant.inventoryQuantity ?? null,
      productId: variant.product?.id,
      productTitle: variant.product?.title,
      handle: variant.product?.handle,
      status: variant.product?.status,
      vendor: variant.product?.vendor ?? null,
    };
  }

  /** Each operation as the request to send and the reading of its answer. */
  const operations = {
    find: {
      /** @param {string} sku */
      plan: (sku) => ({
        query: `query Find($query: String!) { productVariants(first: 100, query: $query) { nodes { ${VARIANT_FIELDS} } } }`,
        variables: { query: `sku:"${sku}"` },
      }),
      /** The search also matches a longer SKU, so keep only the exact one. */
      parse: (/** @type {any} */ answer, /** @type {string} */ sku) =>
        data(answer).productVariants.nodes.map(toItem).filter((/** @type {Item} */ item) => item.sku === sku),
    },
    read: {
      /** @param {string} id */
      plan: (id) => ({
        query: `query Read($id: ID!) { productVariant(id: $id) { ${VARIANT_FIELDS} } }`,
        variables: { id },
      }),
      parse: (/** @type {any} */ answer, /** @type {string} */ id) => {
        const variant = data(answer).productVariant;
        if (!variant) throw new Error(`${id ?? "the variant"} was not found`);
        return toItem(variant);
      },
    },
    update: {
      /**
       * Prices and SKUs live in the variant; the title, the description and the handle live in the product.
       * @param {string} id
       * @param {string} productId
       * @param {{price?: number, sku?: string, compareAtPrice?: number}} changes
       */
      plan: (id, productId, changes) => {
        /** @type {Record<string, unknown>} */
        const input = { id };
        if (changes.price !== undefined) input.price = String(changes.price);
        if (changes.compareAtPrice !== undefined) input.compareAtPrice = String(changes.compareAtPrice);
        if (changes.sku !== undefined) input.inventoryItem = { sku: changes.sku };
        return {
          query:
            "mutation Update($productId: ID!, $variants: [ProductVariantsBulkInput!]!) { productVariantsBulkUpdate(productId: $productId, variants: $variants) { userErrors { field message } } }",
          variables: { productId, variants: [input] },
        };
      },
      parse: (/** @type {any} */ answer) => data(answer, "productVariantsBulkUpdate").productVariantsBulkUpdate,
    },
    create: {
      /** @param {Record<string, unknown>} input a ProductSetInput, with options and variants */
      plan: (input) => ({
        query:
          "mutation Create($input: ProductSetInput!) { productSet(input: $input, synchronous: true) { product { id handle } userErrors { field message } } }",
        variables: { input },
      }),
      parse: (/** @type {any} */ answer) => {
        const response = data(answer).productSet;
        return { ok: !response.userErrors?.length && Boolean(response.product), response };
      },
    },
    uploadPicture: {
      /**
       * The store copies the file from its source address.
       * @param {string} url
       * @param {string} name
       */
      plan: (url, name) => ({
        query:
          "mutation Upload($files: [FileCreateInput!]!) { fileCreate(files: $files) { files { id } userErrors { field message } } }",
        variables: { files: [{ originalSource: url, filename: name, contentType: "IMAGE" }] },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "fileCreate").fileCreate.files[0].id,
    },
    stageUpload: {
      /**
       * Where to send a file that only exists on this machine, like the size chart exported from the story. Send it
       * as a multipart POST to `url`, every field first and the file last, then use `resourceUrl` as the source.
       * @param {string} name
       * @param {string} mimeType
       */
      plan: (name, mimeType) => ({
        query:
          "mutation Stage($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }",
        variables: { input: [{ resource: "IMAGE", filename: name, mimeType, httpMethod: "POST" }] },
      }),
      parse: (/** @type {any} */ answer) => {
        const target = data(answer, "stagedUploadsCreate").stagedUploadsCreate.stagedTargets[0];
        return {
          url: target.url,
          resourceUrl: target.resourceUrl,
          fields: target.parameters.map((/** @type {any} */ p) => [p.name, p.value]),
        };
      },
    },
    stageModel: {
      /**
       * Like `stageUpload`, for a GLB of this machine. The store asks for the size in bytes of a 3D model.
       * @param {string} name
       * @param {number} fileSize
       */
      plan: (name, fileSize) => ({
        query:
          "mutation Stage($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }",
        variables: {
          input: [{ resource: "MODEL_3D", filename: name, mimeType: "model/gltf-binary", fileSize: String(fileSize), httpMethod: "POST" }],
        },
      }),
      parse: (/** @type {any} */ answer) => operations.stageUpload.parse(answer),
    },
    attachModel: {
      /**
       * Adds a 3D model to the media of the product. The store processes it afterwards: read `models`.
       * @param {string} productId
       * @param {string} source a public address or the `resourceUrl` of `stageModel`
       * @param {string} alt
       */
      plan: (productId, source, alt) => ({
        query:
          "mutation AttachModel($product: ProductUpdateInput!, $media: [CreateMediaInput!]) { productUpdate(product: $product, media: $media) { product { id } userErrors { field message } } }",
        variables: { product: { id: productId }, media: [{ originalSource: source, mediaContentType: "MODEL_3D", alt }] },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "productUpdate").productUpdate.product,
    },
    models: {
      /** @param {string} productId */
      plan: (productId) => ({
        query:
          "query Models($id: ID!) { product(id: $id) { media(first: 100) { nodes { mediaContentType ... on Model3d { id alt status mediaErrors { message } } } } } }",
        variables: { id: productId },
      }),
      parse: (/** @type {any} */ answer) => {
        const product = data(answer).product;
        if (!product) throw new Error("The product was not found");
        return product.media.nodes
          .filter((/** @type {any} */ item) => item.mediaContentType === "MODEL_3D")
          .map((/** @type {any} */ item) => ({
            id: item.id,
            alt: item.alt ?? null,
            status: item.status,
            errors: (item.mediaErrors ?? []).map((/** @type {any} */ e) => e.message),
          }));
      },
    },
    replacePicture: {
      /**
       * Swaps the content of a file the store already has. Its address and its place in the product stay.
       * @param {string} fileId
       * @param {string} source a public address or the `resourceUrl` of a staged upload
       * @param {string} [alt]
       */
      plan: (fileId, source, alt) => ({
        query:
          "mutation Replace($files: [FileUpdateInput!]!) { fileUpdate(files: $files) { files { id fileStatus } userErrors { field message } } }",
        variables: { files: [{ id: fileId, originalSource: source, ...(alt ? { alt } : {}) }] },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "fileUpdate").fileUpdate.files[0],
    },
    attachPicture: {
      /**
       * Adds a file of the store to the photos of a product. The product uses the same file, with no copy.
       * @param {string} fileId
       * @param {string} productId
       */
      plan: (fileId, productId) => ({
        query:
          "mutation Attach($files: [FileUpdateInput!]!) { fileUpdate(files: $files) { files { id fileStatus } userErrors { field message } } }",
        variables: { files: [{ id: fileId, referencesToAdd: [productId] }] },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "fileUpdate").fileUpdate.files[0],
    },
    pictures: {
      /**
       * The photos of the product, and the variants with no photo linked. The store shows the main photo of the
       * product for those, but a channel connected to the store may read only the photo of the variant.
       * @param {string} productId
       */
      plan: (productId) => ({
        query:
          "query Pictures($id: ID!) { product(id: $id) { media(first: 100) { nodes { id mediaContentType status preview { image { url } } } } variants(first: 100) { nodes { id title media(first: 1) { nodes { id } } } } } }",
        variables: { id: productId },
      }),
      parse: (/** @type {any} */ answer) => {
        const product = data(answer).product;
        if (!product) throw new Error("The product was not found");
        // A 3D model or a video is not a photo, and does not count in the photo limit.
        const photos = product.media.nodes.filter((/** @type {any} */ item) => (item.mediaContentType ?? "IMAGE") === "IMAGE");
        const media = photos.map((/** @type {any} */ item) => ({ id: item.id, status: item.status, url: item.preview?.image?.url ?? null }));
        const variants = product.variants.nodes.map((/** @type {any} */ item) => ({ id: item.id, title: item.title, mediaId: item.media.nodes[0]?.id ?? null }));
        const missing = variants.filter((/** @type {any} */ item) => !item.mediaId).map((/** @type {any} */ item) => item.id);
        return { media, variants, missing };
      },
    },
    setPicture: {
      /**
       * Links one photo to one or more variants: `mediaId` for a photo the product already has, `url` for a new one.
       * @param {string | string[]} ids
       * @param {string} productId
       * @param {{mediaId?: string, url?: string}} picture
       */
      plan: (ids, productId, { mediaId, url }) => ({
        query:
          "mutation SetPicture($productId: ID!, $variants: [ProductVariantsBulkInput!]!, $media: [CreateMediaInput!]) { productVariantsBulkUpdate(productId: $productId, variants: $variants, media: $media) { userErrors { field message } } }",
        variables: {
          productId,
          variants: [ids].flat().map((id) => (mediaId ? { id, mediaId } : { id, mediaSrc: [url] })),
          media: mediaId ? [] : [{ originalSource: url, mediaContentType: "IMAGE" }],
        },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "productVariantsBulkUpdate").productVariantsBulkUpdate,
    },
    changeHandle: {
      /**
       * Changes the handle and asks the store to redirect the old address to the new one.
       * @param {string} productId
       * @param {string} handle
       */
      plan: (productId, handle) => ({
        query:
          "mutation ChangeHandle($product: ProductUpdateInput!) { productUpdate(product: $product) { product { handle } userErrors { field message } } }",
        variables: { product: { id: productId, handle, redirectNewHandle: true } },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "productUpdate").productUpdate.product,
    },
    changeVendor: {
      /**
       * The vendor is the field Shopify shows as the brand, in the store and in the catalogs of its channels.
       * It takes the brands of the product, never the maker of the piece.
       * @param {string} productId
       * @param {string} vendor
       */
      plan: (productId, vendor) => ({
        query:
          "mutation ChangeVendor($product: ProductUpdateInput!) { productUpdate(product: $product) { product { id vendor } userErrors { field message } } }",
        variables: { product: { id: productId, vendor } },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "productUpdate").productUpdate?.product ?? null,
    },
    archive: {
      /**
       * Archives the whole product: it leaves the store and every sales channel connected to it, and stays
       * in the admin, to turn on again.
       * @param {string} productId
       */
      plan: (productId) => ({
        query:
          "mutation Archive($product: ProductUpdateInput!) { productUpdate(product: $product) { product { id status } userErrors { field message } } }",
        variables: { product: { id: productId, status: "ARCHIVED" } },
      }),
      // The read that follows says whether the product left the store.
      parse: (/** @type {any} */ answer) => data(answer, "productUpdate").productUpdate?.product ?? null,
    },
    redirectsTo: {
      /**
       * Redirects whose target is this path, to point them at the new address and avoid a chain.
       * @param {string} path
       */
      plan: (path) => ({
        query: "query RedirectsTo($query: String!) { urlRedirects(first: 100, query: $query) { nodes { id path target } } }",
        variables: { query: `target:"${path}"` },
      }),
      parse: (/** @type {any} */ answer) => data(answer).urlRedirects.nodes,
    },
    repointRedirect: {
      /**
       * @param {string} id
       * @param {string} target
       */
      plan: (id, target) => ({
        query:
          "mutation Repoint($id: ID!, $urlRedirect: UrlRedirectInput!) { urlRedirectUpdate(id: $id, urlRedirect: $urlRedirect) { urlRedirect { id path target } userErrors { field message } } }",
        variables: { id, urlRedirect: { target } },
      }),
      parse: (/** @type {any} */ answer) => data(answer, "urlRedirectUpdate").urlRedirectUpdate.urlRedirect,
    },
  };

  /** @type {((request: Request) => Promise<unknown>) | null} */
  let execute = null;

  /**
   * @param {keyof typeof operations} name
   * @param {unknown[]} args
   */
  async function run(name, ...args) {
    if (!execute) throw new Error("Call productAdapters.shopify.connect(execute), or send plan.<operation> with the connected MCP.");
    const operation = /** @type {any} */ (operations[name]);
    return operation.parse(await execute(operation.plan(...args)), ...args);
  }

  /**
   * Reads the variant and compares it with what the registry says, field by field.
   * @param {Item} item
   * @param {Record<string, unknown>} expected
   */
  function differences(item, expected) {
    return scope.productPort.compareFields(expected, item);
  }

  /**
   * Reads the variant, sends the changes, and reads it again.
   * @param {string} id
   * @param {{price?: number, sku?: string, compareAtPrice?: number}} changes
   */
  async function update(id, changes) {
    const before = await run("read", id);
    await run("update", id, before.productId, changes);
    const after = await run("read", id);
    /** @type {Record<string, [unknown, unknown]>} */
    const changed = {};
    /** @type {Record<string, [unknown, unknown]>} */
    const unexpected = {};
    for (const field of CHECKED_FIELDS) {
      const old = /** @type {any} */ (before)[field];
      const now = /** @type {any} */ (after)[field];
      const expected = field in changes ? /** @type {any} */ (changes)[field] : old;
      if (now !== old) changed[field] = [old, now];
      if (field !== "status" && now !== expected) unexpected[field] = [expected, now];
    }
    return { before, after, changed, unexpected };
  }

  /** @param {string | null} url */
  const fileName = (url) => url?.split("?")[0].split("/").pop() ?? null;

  /**
   * Links the photo to the variant and reads it again. A photo the product already has, by its file name, is
   * reused, so the product does not get a second copy.
   * @param {string} id the variant
   * @param {string} url
   */
  async function setPicture(id, url) {
    const { productId, status } = await run("read", id);
    const photoOf = (/** @type {any} */ pictures) => pictures.variants.find((/** @type {any} */ item) => item.id === id);
    const pictures = await run("pictures", productId);
    const mediaId = pictures.media.find((/** @type {any} */ item) => fileName(item.url) === fileName(url))?.id;
    await run("setPicture", id, productId, mediaId ? { mediaId } : { url });
    const before = photoOf(pictures);
    const after = photoOf(await run("pictures", productId));
    const linked = mediaId ? after.mediaId === mediaId : Boolean(after.mediaId) && after.mediaId !== before.mediaId;
    return { before, after, ok: linked && (await run("read", id)).status === status };
  }

  /**
   * Archives the product of the variant and reads it again.
   * @param {string} id the variant
   */
  async function deactivate(id) {
    const before = await run("read", id);
    await run("archive", before.productId);
    const after = await run("read", id);
    return { before, after, ok: after.status === "ARCHIVED" };
  }

  scope.productAdapters = scope.productAdapters ?? {};
  scope.productAdapters.shopify = {
    unsupported: [],
    connect: (/** @type {(request: Request) => Promise<unknown>} */ fn) => {
      execute = fn;
    },
    plan: Object.fromEntries(Object.entries(operations).map(([name, op]) => [name, op.plan])),
    parse: Object.fromEntries(Object.entries(operations).map(([name, op]) => [name, op.parse])),
    differences,
    find: (/** @type {string} */ sku) => run("find", sku),
    read: (/** @type {string} */ id) => run("read", id),
    create: (/** @type {Record<string, unknown>} */ input) => run("create", input),
    update,
    uploadPicture: (/** @type {string} */ url, /** @type {string} */ name) => run("uploadPicture", url, name),
    pictures: (/** @type {string} */ productId) => run("pictures", productId),
    stageUpload: (/** @type {string} */ name, /** @type {string} */ mimeType) => run("stageUpload", name, mimeType),
    stageModel: (/** @type {string} */ name, /** @type {number} */ fileSize) => run("stageModel", name, fileSize),
    attachModel: (/** @type {string} */ productId, /** @type {string} */ source, /** @type {string} */ alt) =>
      run("attachModel", productId, source, alt),
    models: (/** @type {string} */ productId) => run("models", productId),
    replacePicture: (/** @type {string} */ fileId, /** @type {string} */ source, /** @type {string} */ alt) =>
      run("replacePicture", fileId, source, alt),
    attachPicture: (/** @type {string} */ fileId, /** @type {string} */ productId) => run("attachPicture", fileId, productId),
    setPicture,
    verify: async (/** @type {string} */ id, /** @type {Record<string, unknown>} */ expected) => {
      const item = await run("read", id);
      return { item, differences: differences(item, expected) };
    },
    deactivate,
    changeVendor: (/** @type {string} */ productId, /** @type {string} */ vendor) => run("changeVendor", productId, vendor),
    changeHandle: (/** @type {string} */ productId, /** @type {string} */ handle) => run("changeHandle", productId, handle),
    redirectsTo: (/** @type {string} */ path) => run("redirectsTo", path),
    repointRedirect: (/** @type {string} */ id, /** @type {string} */ target) => run("repointRedirect", id, target),
  };

  /** The command line, when Node runs this file directly. */
  const node = scope.process;
  if (typeof window === "undefined" && node?.argv?.[1] && /shopify\.js$/.test(node.argv[1])) {
    const fs = node.getBuiltinModule("node:fs");
    const path = node.getBuiltinModule("node:path");
    (0, eval)(fs.readFileSync(path.join(path.dirname(node.argv[1]), "port.js"), "utf8"));
    const [mode, name, ...rest] = node.argv.slice(2);
    const args = rest.map((/** @type {string} */ arg) => (/^[[{]/.test(arg) ? JSON.parse(arg) : arg));
    const answer = () => JSON.parse(fs.readFileSync(0, "utf8"));
    const print = (/** @type {unknown} */ value) => node.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
    if (mode === "plan") print(/** @type {any} */ (operations)[name].plan(...args));
    else if (mode === "parse") print(/** @type {any} */ (operations)[name].parse(answer(), ...args));
    else if (mode === "verify") {
      const item = operations.read.parse(answer(), "the variant");
      print({ item, differences: differences(item, JSON.parse(name)) });
    } else throw new Error("Use: node shopify.js plan|parse <operation> [arguments] or verify '<registry json>'");
  }
})();
