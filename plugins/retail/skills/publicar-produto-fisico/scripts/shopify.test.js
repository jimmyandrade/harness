// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const read = (/** @type {string} */ name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");
const script = fileURLToPath(new URL("./shopify.js", import.meta.url));

/** Objects made inside the vm have its prototypes, so compare them as plain JSON. */
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

const variant = {
  id: "gid://shopify/ProductVariant/1",
  title: "P",
  sku: "SHO-1-P",
  price: "160.00",
  inventoryQuantity: 2,
  product: { id: "gid://shopify/Product/9", title: "Short", handle: "short", status: "ACTIVE", vendor: "Casa" },
};

/**
 * Loads the port and the Shopify adapter as plain scripts, connected to a fake GraphQL endpoint.
 * @param {(request: {query: string, variables: Record<string, any>}) => unknown} answer
 */
function load(answer) {
  /** @type {{query: string, variables: Record<string, any>}[]} */
  const requests = [];
  const window = {};
  const context = vm.createContext({ window, JSON, Error, Object, Array, Promise, String, Number });
  vm.runInContext(read("port.js"), context);
  vm.runInContext(read("shopify.js"), context);
  const shopify = /** @type {any} */ (window).productAdapters.shopify;
  shopify.connect(async (/** @type {{query: string, variables: Record<string, any>}} */ request) => {
    requests.push(request);
    return answer(request);
  });
  return { shopify, requests };
}

describe("the shopify adapter", () => {
  describe("read", () => {
    it("returns the variant in the shape of the port, with the price as a number", async () => {
      const { shopify } = load(() => ({ data: { productVariant: variant } }));

      const item = await shopify.read(variant.id);

      assert.deepEqual(plain(item), {
        id: variant.id,
        title: "P",
        price: 160,
        sku: "SHO-1-P",
        quantity: 2,
        productId: "gid://shopify/Product/9",
        productTitle: "Short",
        handle: "short",
        status: "ACTIVE",
        vendor: "Casa",
      });
    });

    describe("when the variant does not exist", () => {
      it("throws with the id", async () => {
        const { shopify } = load(() => ({ data: { productVariant: null } }));

        await assert.rejects(shopify.read("gid://shopify/ProductVariant/404"), /ProductVariant\/404/);
      });
    });
  });

  describe("find", () => {
    it("filters the variants by the exact SKU", async () => {
      const { shopify, requests } = load(() => ({ data: { productVariants: { nodes: [variant] } } }));

      await shopify.find("SHO-1-P");

      assert.equal(requests[0].variables.query, 'sku:"SHO-1-P"');
    });

    it("drops a variant whose SKU only looks like the one asked", async () => {
      const other = { ...variant, id: "gid://shopify/ProductVariant/2", sku: "SHO-1-PP" };
      const { shopify } = load(() => ({ data: { productVariants: { nodes: [variant, other] } } }));

      const items = await shopify.find("SHO-1-P");

      assert.deepEqual(plain(items).map((/** @type {{id: string}} */ item) => item.id), [variant.id]);
    });
  });

  describe("update", () => {
    it("sends the price as money and the SKU in the inventory item of the product's variant", async () => {
      const { shopify, requests } = load((request) =>
        request.query.includes("productVariantsBulkUpdate")
          ? { data: { productVariantsBulkUpdate: { userErrors: [] } } }
          : { data: { productVariant: variant } },
      );

      await shopify.update(variant.id, { price: 170, sku: "SHO-1-P" });

      const mutation = requests.find((request) => request.query.includes("productVariantsBulkUpdate"));
      assert.deepEqual(plain(mutation?.variables), {
        productId: "gid://shopify/Product/9",
        variants: [{ id: variant.id, price: "170", inventoryItem: { sku: "SHO-1-P" } }],
      });
    });

    it("reports a field the store kept different from what was sent", async () => {
      const { shopify } = load((request) =>
        request.query.includes("productVariantsBulkUpdate")
          ? { data: { productVariantsBulkUpdate: { userErrors: [] } } }
          : { data: { productVariant: variant } },
      );

      const result = await shopify.update(variant.id, { price: 170 });

      assert.deepEqual(plain(result.unexpected), { price: [170, 160] });
    });

    describe("when the store answers user errors", () => {
      it("throws with the message", async () => {
        const { shopify } = load((request) =>
          request.query.includes("productVariantsBulkUpdate")
            ? { data: { productVariantsBulkUpdate: { userErrors: [{ field: ["price"], message: "Price is invalid" }] } } }
            : { data: { productVariant: variant } },
        );

        await assert.rejects(shopify.update(variant.id, { price: -1 }), /Price is invalid/);
      });
    });
  });

  describe("create", () => {
    it("returns ok false with the user errors of productSet", async () => {
      const { shopify } = load(() => ({
        data: { productSet: { product: null, userErrors: [{ field: ["handle"], message: "Handle taken" }] } },
      }));

      const result = await shopify.create({ title: "Short" });

      assert.equal(result.ok, false);
    });
  });

  describe("uploadPicture", () => {
    it("returns the id of the file created from the source address", async () => {
      const { shopify, requests } = load(() => ({
        data: { fileCreate: { files: [{ id: "gid://shopify/MediaImage/5" }], userErrors: [] } },
      }));

      const id = await shopify.uploadPicture("https://cdn.example/foto.jpg", "foto.jpg");

      assert.equal(id, "gid://shopify/MediaImage/5");
      assert.deepEqual(plain(requests[0].variables.files), [
        { originalSource: "https://cdn.example/foto.jpg", filename: "foto.jpg", contentType: "IMAGE" },
      ]);
    });
  });

  describe("stageUpload", () => {
    it("returns where to send a local file and the address the store reads it from", async () => {
      const { shopify, requests } = load(() => ({
        data: {
          stagedUploadsCreate: {
            stagedTargets: [
              {
                url: "https://staged.example/",
                resourceUrl: "https://staged.example/tmp/tabela.png",
                parameters: [{ name: "key", value: "tmp/tabela.png" }],
              },
            ],
            userErrors: [],
          },
        },
      }));

      const target = await shopify.stageUpload("tabela.png", "image/png");

      assert.deepEqual(plain(target), {
        url: "https://staged.example/",
        resourceUrl: "https://staged.example/tmp/tabela.png",
        fields: [["key", "tmp/tabela.png"]],
      });
      assert.deepEqual(plain(requests[0].variables.input), [
        { resource: "IMAGE", filename: "tabela.png", mimeType: "image/png", httpMethod: "POST" },
      ]);
    });
  });

  describe("replacePicture", () => {
    it("swaps the content of a file the product already shows, keeping its address", async () => {
      const { shopify, requests } = load(() => ({
        data: { fileUpdate: { files: [{ id: "gid://shopify/MediaImage/5", fileStatus: "READY" }], userErrors: [] } },
      }));

      const file = await shopify.replacePicture("gid://shopify/MediaImage/5", "https://staged.example/tmp/tabela.png", "Tabela de medidas");

      assert.deepEqual(plain(file), { id: "gid://shopify/MediaImage/5", fileStatus: "READY" });
      assert.deepEqual(plain(requests[0].variables.files), [
        { id: "gid://shopify/MediaImage/5", originalSource: "https://staged.example/tmp/tabela.png", alt: "Tabela de medidas" },
      ]);
    });
  });

  describe("attachPicture", () => {
    it("adds a file of the store to the photos of a product, without copying it", async () => {
      const { shopify, requests } = load(() => ({
        data: { fileUpdate: { files: [{ id: "gid://shopify/MediaImage/5", fileStatus: "READY" }], userErrors: [] } },
      }));

      await shopify.attachPicture("gid://shopify/MediaImage/5", "gid://shopify/Product/1");

      assert.deepEqual(plain(requests[0].variables.files), [
        { id: "gid://shopify/MediaImage/5", referencesToAdd: ["gid://shopify/Product/1"] },
      ]);
    });
  });

  describe("stageModel", () => {
    it("asks for a 3D model target with the size of the file", async () => {
      const { shopify, requests } = load(() => ({
        data: { stagedUploadsCreate: { stagedTargets: [{ url: "u", resourceUrl: "r", parameters: [] }], userErrors: [] } },
      }));

      const target = await shopify.stageModel("peca.glb", 1262600);

      assert.deepEqual(plain(target), { url: "u", resourceUrl: "r", fields: [] });
      assert.deepEqual(plain(requests[0].variables.input), [
        { resource: "MODEL_3D", filename: "peca.glb", mimeType: "model/gltf-binary", fileSize: "1262600", httpMethod: "POST" },
      ]);
    });
  });

  describe("attachModel", () => {
    it("adds the model to the media of the product", async () => {
      const { shopify, requests } = load(() => ({
        data: { productUpdate: { product: { id: "gid://shopify/Product/9" }, userErrors: [] } },
      }));

      await shopify.attachModel("gid://shopify/Product/9", "https://staged.example/peca.glb", "Modelo 3D");

      assert.deepEqual(plain(requests[0].variables), {
        product: { id: "gid://shopify/Product/9" },
        media: [{ originalSource: "https://staged.example/peca.glb", mediaContentType: "MODEL_3D", alt: "Modelo 3D" }],
      });
    });
  });

  describe("models", () => {
    it("lists only the 3D models of the product, with the errors of each", async () => {
      const { shopify } = load(() => ({
        data: {
          product: {
            media: {
              nodes: [
                { mediaContentType: "IMAGE" },
                { mediaContentType: "MODEL_3D", id: "gid://shopify/Model3d/1", alt: "Modelo 3D", status: "FAILED", mediaErrors: [{ message: "Model failed validation" }] },
              ],
            },
          },
        },
      }));

      const models = await shopify.models("gid://shopify/Product/9");

      assert.deepEqual(plain(models), [
        { id: "gid://shopify/Model3d/1", alt: "Modelo 3D", status: "FAILED", errors: ["Model failed validation"] },
      ]);
    });
  });

  describe("pictures", () => {
    it("does not count a 3D model as a photo", async () => {
      const { shopify } = load(() => ({
        data: {
          product: {
            media: {
              nodes: [
                { id: "gid://shopify/MediaImage/5", mediaContentType: "IMAGE", status: "READY", preview: null },
                { id: "gid://shopify/Model3d/1", mediaContentType: "MODEL_3D", status: "READY", preview: null },
              ],
            },
            variants: { nodes: [] },
          },
        },
      }));

      const pictures = await shopify.pictures("gid://shopify/Product/9");

      assert.deepEqual(plain(pictures.media.map((/** @type {any} */ item) => item.id)), ["gid://shopify/MediaImage/5"]);
    });
  });

  describe("changeHandle", () => {
    it("asks the store to redirect the old address to the new one", async () => {
      const { shopify, requests } = load(() => ({
        data: { productUpdate: { product: { handle: "short-rio-azul" }, userErrors: [] } },
      }));

      await shopify.changeHandle("gid://shopify/Product/9", "short-rio-azul");

      assert.deepEqual(plain(requests[0].variables.product), {
        id: "gid://shopify/Product/9",
        handle: "short-rio-azul",
        redirectNewHandle: true,
      });
    });
  });

  describe("changeVendor", () => {
    it("writes the brand in the vendor of the product", async () => {
      const { shopify, requests } = load(() => ({
        data: { productUpdate: { product: { id: "gid://shopify/Product/9", vendor: "Casa x Parceira" }, userErrors: [] } },
      }));

      await shopify.changeVendor("gid://shopify/Product/9", "Casa x Parceira");

      assert.deepEqual(plain(requests[0].variables), { product: { id: "gid://shopify/Product/9", vendor: "Casa x Parceira" } });
    });
  });

  describe("verify", () => {
    it("reports a vendor that differs from the brands of the registry", async () => {
      const { shopify } = load(() => ({ data: { productVariant: variant } }));

      const result = await shopify.verify(variant.id, { vendor: "Parceira" });

      assert.deepEqual(plain(result.differences), { vendor: ["Parceira", "Casa"] });
    });
  });

  describe("deactivate", () => {
    it("archives the product of the variant and reads it again", async () => {
      let status = "ACTIVE";
      const { shopify, requests } = load((request) => {
        if (request.query.startsWith("mutation")) {
          status = request.variables.product.status;
          return { data: { productUpdate: { product: { id: variant.product.id, status }, userErrors: [] } } };
        }
        return { data: { productVariant: { ...variant, product: { ...variant.product, status } } } };
      });

      const result = await shopify.deactivate(variant.id);

      const mutation = requests.find((request) => request.query.startsWith("mutation"));
      assert.deepEqual([plain(mutation?.variables.product), result.ok, result.after.status], [
        { id: "gid://shopify/Product/9", status: "ARCHIVED" },
        true,
        "ARCHIVED",
      ]);
    });
  });

  describe("with the pictures of a product", () => {
    const media = [
      { id: "gid://shopify/MediaImage/1", status: "READY", preview: { image: { url: "https://cdn.shopify.com/files/front.png?v=1" } } },
      { id: "gid://shopify/MediaImage/2", status: "PROCESSING", preview: null },
    ];

    /**
     * A product with two variants, P with the first photo and M with none, that keeps what the update sends.
     * @param {{keeps?: boolean}} [options] whether the store keeps the photo sent
     */
    function product({ keeps = true } = {}) {
      /** @type {Record<string, string | null>} */
      const photos = { "gid://shopify/ProductVariant/1": media[0].id, "gid://shopify/ProductVariant/2": null };
      return load(({ query, variables }) => {
        if (query.includes("productVariantsBulkUpdate")) {
          for (const { id, mediaId } of variables.variants) if (keeps) photos[id] = mediaId ?? "gid://shopify/MediaImage/3";
          return { data: { productVariantsBulkUpdate: { userErrors: [] } } };
        }
        if (query.includes("productVariant(")) return { data: { productVariant: { ...variant, id: variables.id } } };
        const nodes = Object.entries(photos).map(([id, photo]) => ({ id, title: id.slice(-1), media: { nodes: photo ? [{ id: photo }] : [] } }));
        return { data: { product: { media: { nodes: media }, variants: { nodes } } } };
      });
    }

    describe("pictures", () => {
      it("lists the photos and the variants with no photo linked", async () => {
        const { shopify } = product();

        const result = await shopify.pictures("gid://shopify/Product/9");

        assert.deepEqual(plain(result.media[0]), { id: media[0].id, status: "READY", url: "https://cdn.shopify.com/files/front.png?v=1" });
        assert.deepEqual(plain(result.missing), ["gid://shopify/ProductVariant/2"]);
      });
    });

    describe("setPicture", () => {
      it("links the photo the product already has, without a second copy", async () => {
        const { shopify, requests } = product();

        const result = await shopify.setPicture("gid://shopify/ProductVariant/2", "https://cdn.shopify.com/files/front.png?v=2");

        const mutation = requests.find((request) => request.query.includes("productVariantsBulkUpdate"));
        assert.deepEqual(plain(mutation?.variables), {
          productId: "gid://shopify/Product/9",
          variants: [{ id: "gid://shopify/ProductVariant/2", mediaId: media[0].id }],
          media: [],
        });
        assert.equal(result.ok, true);
      });

      it("adds a new photo to the product and links it to the variant", async () => {
        const { shopify, requests } = product();

        const result = await shopify.setPicture("gid://shopify/ProductVariant/2", "https://example.com/back.png");

        const mutation = requests.find((request) => request.query.includes("productVariantsBulkUpdate"));
        assert.deepEqual(plain(mutation?.variables.variants), [{ id: "gid://shopify/ProductVariant/2", mediaSrc: ["https://example.com/back.png"] }]);
        assert.deepEqual(plain(mutation?.variables.media), [{ originalSource: "https://example.com/back.png", mediaContentType: "IMAGE" }]);
        assert.equal(result.ok, true);
      });

      describe("when the store does not keep the photo", () => {
        it("returns not ok", async () => {
          const { shopify } = product({ keeps: false });

          const result = await shopify.setPicture("gid://shopify/ProductVariant/2", "https://example.com/back.png");

          assert.equal(result.ok, false);
        });
      });

      it("links one photo to several variants in one request", () => {
        const { shopify } = product();

        const request = shopify.plan.setPicture(["V1", "V2"], "P1", { mediaId: "M1" });

        assert.deepEqual(plain(request.variables.variants), [{ id: "V1", mediaId: "M1" }, { id: "V2", mediaId: "M1" }]);
      });
    });
  });

  describe("redirectsTo", () => {
    it("lists the redirects whose target is the address", async () => {
      const { shopify, requests } = load(() => ({
        data: { urlRedirects: { nodes: [{ id: "gid://shopify/UrlRedirect/1", path: "/products/a", target: "/products/b" }] } },
      }));

      const redirects = await shopify.redirectsTo("/products/b");

      assert.equal(requests[0].variables.query, 'target:"/products/b"');
      assert.equal(redirects.length, 1);
    });
  });

  describe("from the command line", () => {
    it("prints the query and the variables of an operation, for the agent to send", () => {
      const output = execFileSync(process.execPath, [script, "plan", "find", "SHO-1-P"], { encoding: "utf8" });

      assert.equal(JSON.parse(output).variables.query, 'sku:"SHO-1-P"');
    });

    it("reads the answer of an operation and prints the result", () => {
      const output = execFileSync(process.execPath, [script, "parse", "read"], {
        encoding: "utf8",
        input: JSON.stringify({ data: { productVariant: variant } }),
      });

      assert.equal(JSON.parse(output).price, 160);
    });

    it("compares the answer of a read with the registry fields", () => {
      const output = execFileSync(process.execPath, [script, "verify", JSON.stringify({ price: 160, sku: "SHO-2-P" })], {
        encoding: "utf8",
        input: JSON.stringify({ data: { productVariant: variant } }),
      });

      assert.deepEqual(JSON.parse(output).differences, { sku: ["SHO-2-P", "SHO-1-P"] });
    });
  });
});
