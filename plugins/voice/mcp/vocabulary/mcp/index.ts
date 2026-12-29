/**
 * MCP server for the vocabulary.
 *
 * lookup_term reads one term, and lookup_terms reads several in one call. exists_in_text maps each token to whether it
 * exists. classify_text gives the level of each word, emoji, and punctuation mark, and of each expression of the glossary that the text uses. write_terms inserts, updates, upserts, or fills terms for one language. delete_terms deletes rows.
 * get_version returns the version of the engine. migrate_glossary rewrites the rows that use a deprecated state
 * or category. init_glossary creates the empty glossary of a new language.
 *
 * The protocol, its errors, and the stdio framing come from the low-level Server and StdioServerTransport of
 * @modelcontextprotocol/sdk. This module keeps the tool schemas and what each tool does.
 *
 * Run: node api/mcp/index.ts
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js"

import { classifyPhrase } from "../routes/classify-text/index.ts"
import { existsPhrase } from "../routes/exists/index.ts"
import { lookupTerm, lookupTerms } from "../routes/lookup/index.ts"
import { auditGlossary } from "../shared/review.ts"
import { Glossary, deleteBatch, initGlossary, migrate, writeBatch } from "../shared/glossary.ts"
import { parseBody } from "../shared/http.ts"
import { readOptions } from "../shared/options.ts"
import { versionInfo } from "../shared/version.ts"
import { LEVELS, LOOKUP_LIMIT, auditRequest, classifyTextRequest, lookupRequest, initRequest, lookupTermsRequest, migrateRequest } from "../shared/schema.ts"
import { isMain } from "../shared/main.ts"

const languageProperty = { type: "string", description: "BCP 47 tag of the text, such as pt-BR." }

const tagsFilter = {
  type: "array",
  items: { type: "string" },
  description: "Speaker, event, or channel of the text, such as maria-silva or festival-de-verao. A row tagged only for other contexts reads as absent. A row without tags always applies, and a row whose tags meet the read wins over it for the same spelling. Omit to read every row.",
}

export const tools = [
  {
    name: "lookup_term",
    description: "Read one vocabulary term or expression, including an emoji. Returns whether it exists and the stored row. state is one of five levels, from forbidden through strongly_discouraged, discouraged, and allowed_with_care to allowed. A stop word returns stop_word true, and has no state when it was stored without one. With tags, a tag in forbidden_in or allowed_in changes state, and base_state keeps the level of the row. legacy_state names a deprecated state still stored. Case matches the stored term. An accent, a plural, a gender, and another word are their own rows. A row with case_sensitive also returns case_matches: when it is false, write the stored term, not the submitted casing. A spelling may keep one row per set of tags: with tags, the rows whose tags meet the read win over the row without tags, and without tags the row without tags wins. When more than one row wins, the fields are the first one and rows lists every one. When the person asks which variations were registered, read each form, name the ones that exist and the ones that do not, and ask the state before writing a missing form.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        term: { type: "string" },
        tags: tagsFilter,
      },
      required: ["language", "term"],
    },
  },
  {
    name: "lookup_terms",
    description: `Read several vocabulary terms or expressions in one call, up to ${LOOKUP_LIMIT}, instead of one lookup_term call per term. A term of more than one word is read as a whole, unlike exists_in_text, which checks word by word. Returns language and results, one per submitted term and in that order, each exactly what lookup_term returns for it: whether it exists and the stored row. Use it to find out which terms of a plan are already stored, and read a row with its notes from the result instead of asking again.`,
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        terms: { type: "array", items: { type: "string" }, minItems: 1, maxItems: LOOKUP_LIMIT },
        tags: tagsFilter,
      },
      required: ["language", "terms"],
    },
  },
  {
    name: "exists_in_text",
    description: "Return a record of each word, emoji, and punctuation mark in a text to whether that token exists in the vocabulary. A token that only matches a case_sensitive row in another casing maps to { exists, term, case_matches: false } instead of true: write term, the stored spelling.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        text: { type: "string" },
        tags: tagsFilter,
      },
      required: ["language", "text"],
    },
  },
  {
    name: "classify_text",
    description: "Classify each word, emoji, and punctuation mark of a text, and each glossary row of more than one word that the text uses. Returns language, submitted, words, and expressions. words has one item per token and in order, each with its level (forbidden, strongly_discouraged, discouraged, allowed_with_care, allowed, stop_word, or not_registered), the stored term, and, for a level that is avoided, the recommended term: the row's alternative or, without one, its substitution. A row of more than one word is not matched in words: expressions lists each one the text uses, found whatever its casing and spacing, with the same fields as a word plus start and end, the index of its first token in words and the index after its last. Two expressions that overlap are both listed. Read words and expressions, since a forbidden expression only appears in expressions. Use it to check a draft before publishing it. With tags, a row tagged only for another speaker, event, or channel reads as not registered, and a tag in forbidden_in or allowed_in changes the level of a word: the level is the one for that context and base_state keeps the level of the row. A word or an expression forbidden only by its context also returns the reason, the when, and the alternatives of the row, so pass the format or channel of the draft as a tag, such as review or chat. Without tags the level is the stored one.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        text: { type: "string" },
        tags: tagsFilter,
      },
      required: ["language", "text"],
    },
  },
  {
    name: "write_terms",
    description: "Insert, update, upsert, or fill vocabulary terms for one language, including an emoji, one term or a whole migrated batch. Searches first by spelling: case keeps the stored row, and a new term is stored in lowercase unless case_sensitive is true. An accent, a plural, a gender, and another word each keep their own row. A row is its spelling and its set of tags, so the same spelling may keep a row without tags and one row per set of tags. tags names the row a call writes, and tags [] is the row without tags. An insert without tags writes the row without tags. An update or an upsert without tags writes the only row of the spelling, or the row without tags when it has more; to correct a tagged row of such a spelling, send its tags. update never adds a row. fill is an upsert that never touches a row that holds a decision, one with decided_by or decided_at: it fills the rows the glossary made on its own and writes the terms that are absent, and it reports a row that holds a decision in skipped. Use it to import a batch from another source. Write only what the person gave: ask before the alternatives of a new forbidden term, and an empty list is valid. A cliché is category cliche and forbidden, and its description names the image, scene, action, effect, or situation that replaces it. forbidden and allowed are general rules: they take no when and no tags. A term cannot be its own example. A term, an example, a rejected example, and an alternative take no real link: write a placeholder, such as [task link], and keep the address in source.  A term that belongs to one speaker, event, or channel keeps tags, and when still says the rule in words. allowed_in and forbidden_in name the formats or channels where the level changes. description, reason, substitution, and when are optional while a glossary migrates: validation warn lists a missing one in incomplete, and enforce refuses it. An update or an upsert of a term that is stored keeps every field the call does not send, so send only what changes, with state and term. Send a field empty, as \"\" or [], to clear it. The merged row must be valid: moving a row to a level that refuses a stored field, such as when on allowed, is refused until the call clears that field. The response lists inserted, updated, unchanged, skipped, incomplete, and warnings, and each updated row is the whole stored row. A batch with a problem writes nothing, and the refusal lists every problem with its term, so fix them all and send the batch again. With dry_run true nothing is written: the response lists what would be inserted, updated, left unchanged, skipped, or incomplete, and refused, the way a write would. Run a dry run before a large batch.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        mode: { type: "string", enum: ["insert", "update", "upsert", "fill"] },
        dry_run: {
          type: "boolean",
          description: "True to validate and report what the write would do, with the problems it would refuse, and leave the glossary unchanged. The response has dry_run true and refused.",
        },
        validation: {
          type: "string",
          enum: ["optional", "warn", "enforce"],
          description: "What a term without an expected field does. warn, the default, writes it and lists it in incomplete. enforce refuses it.",
        },
        terms: {
          type: "array",
          items: {
            type: "object",
            properties: {
              state: {
                type: "string",
                enum: [...LEVELS, "situationally_allowed"],
                description: "Level of the term. Required, except for a stop word, which may have none. situationally_allowed is deprecated and is written as allowed_with_care.",
              },
              term: { type: "string" },
              categories: { type: "array", items: { type: "string" }, description: "English words, such as punctuation or slang." },
              category: { type: "string", description: "Deprecated. Send categories." },
              description: { type: "string" },
              reason: { type: "string" },
              examples: { type: "array", items: { type: "string" } },
              substitution: { type: "string" },
              rejected: { type: "array", items: { type: "string" } },
              alternatives: { type: "array", items: { type: "string" } },
              related: { type: "array", items: { type: "string" } },
              when: { type: "string" },
              tags: {
                type: "array",
                items: { type: "string" },
                description: "Not on forbidden or allowed. Lowercase kebab-case names of the speaker, event, or channel the term belongs to, such as maria-silva, festival-de-verao, or palco. The set of tags names the row, with the spelling: other tags write another row of the same spelling, and [] is the row without tags. A missing example is created with the same tags.",
              },
              allowed_in: {
                type: "array",
                items: { type: "string" },
                description: "Kebab-case formats or channels where the term is allowed, such as whatsapp. A read with that tag returns allowed.",
              },
              forbidden_in: {
                type: "array",
                items: { type: "string" },
                description: "Kebab-case formats or channels where the term is forbidden, such as feed. A read with that tag returns forbidden, even if allowed_in has it too.",
              },
              decided_by: {
                type: "object",
                description: "Who decided the level, as the people fields of package.json. Use the individual e-mail of the person, never a shared role account.",
                properties: {
                  name: { type: "string", description: "The name of who decided." },
                  email: { type: "string", description: "The individual e-mail of who decided." },
                  url: { type: "string", description: "A URL of who decided, such as a profile page." },
                },
                required: ["name"],
              },
              decided_at: { type: "string", description: "The day the level was decided, as an ISO 8601 date, YYYY-MM-DD. Do not repeat it in notes." },
              source: { type: "string", description: "Where the row came from, such as the URL of a page. It only records the origin: several terms from the same page or message may share it, and it never makes one row stand for another." },
              notes: {
                type: "string",
                description: "Free text kept with the row: the history of the term, a link, or a limit that description and when do not say. Who decided goes in decided_by and the day in decided_at; do not repeat them here. description still says what the term is.",
              },
              case_sensitive: {
                type: "boolean",
                description: "True for a spelling whose casing is part of the term, such as a brand name like iPhone. The term keeps its casing as given, and a read in another casing reports case_matches false. Omit or false for an ordinary word.",
              },
              stop_word: {
                type: "boolean",
                description: "True for a stop word, a function word such as an article or a preposition. A stop word may omit state: whether it is allowed depends on the expression around it, which is its own row, such as a forbidden phrase that contains it.",
              },
            },
            required: ["term"],
          },
        },
      },
      required: ["language", "mode", "terms"],
    },
  },
  {
    name: "delete_terms",
    description: "Delete rows of the vocabulary of one language, one row or a whole batch. A row is its spelling and its set of tags, so tags names the row to delete and tags [] is the row without tags. Without tags the call takes the only row of the spelling and is refused, with the tags of each row, when the spelling has more than one. A spelling or tags that no row has are skipped, never created. The last row of a spelling that another row still names, as an alternative, a rejected example, an example, or a related term, is refused with the rows that name it: clear that link with write_terms first, so no link points at a term that is gone. To drop only the tags of a row, send write_terms update with tags [] when it is the only row of its spelling; when the spelling already has a row without tags, delete the tagged row instead. A batch with a problem deletes nothing, and the refusal lists every problem with its term. The response returns each deleted row whole, so a wrong delete can be written back with write_terms insert. With dry_run true nothing is deleted: the response lists what would be deleted, skipped, and refused. Run a dry run first, and ask the person before a delete.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        dry_run: {
          type: "boolean",
          description: "True to report what the delete would do, with the problems it would refuse, and leave the glossary unchanged. The response has dry_run true and refused.",
        },
        terms: {
          type: "array",
          minItems: 1,
          items: {
            type: "object",
            properties: {
              term: { type: "string" },
              tags: {
                type: "array",
                items: { type: "string" },
                description: "The set of tags of the row to delete, such as maria-silva. [] is the row without tags. Omit it to take the only row of the spelling.",
              },
            },
            required: ["term"],
          },
        },
      },
      required: ["language", "terms"],
    },
  },
  {
    name: "get_version",
    description: "Return the name and version of the vocabulary engine. If you work in a project that pins a version of the harness, call it before reading or writing the vocabulary and compare the two. When they differ, the installed plugin or dependency is outdated: update it before going on. Without such a project, there is nothing to compare.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "migrate_glossary",
    description: "List the rows of one language that still use a deprecated state, such as situationally_allowed, or the deprecated category. With write true, rewrite them as their level and categories. Without it, the file stays as it is.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
        write: { type: "boolean" },
      },
      required: ["language"],
    },
  },
  {
    name: "audit_glossary",
    description: "Review the glossary of one language without changing it. A finding is an example, an alternative, or a substitution that holds a term a row without tags forbids, or a field that the level of a row expects and a row that records a decision lacks. counts gives the rows, the rows that record no decision, which are the rows the glossary made on its own, and the findings. Call it before a commit that changes the glossary.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
      },
      required: ["language"],
    },
  },
  {
    name: "init_glossary",
    description: "Create the empty glossary of a language that has none yet, after the person confirms the language. Every other tool answers that a language without a glossary has none yet. An existing glossary stays as it is, and created is false. An invalid tag answers Unknown language and creates nothing. Never create the glossary file by hand.",
    inputSchema: {
      type: "object",
      properties: {
        language: languageProperty,
      },
      required: ["language"],
    },
  },
]

/** What get_version says on a server reached over a network, where the client has nothing to compare or update. */
const REMOTE_VERSION_DESCRIPTION = "Return the name and version of the vocabulary engine of this remote server. You have no action to take on this number, and it does not say whether the glossary is current."

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean }

/**
 * Options of a vocabulary server.
 */
export type VocabularyServerOptions = {
  /** Whether the server offers a tool. A tool it does not offer is missing from tools/list and refused on tools/call. */
  allowTool?: (name: string) => boolean
  /** Whether the client reaches the server over a network, so it cannot update the engine that answers. */
  remote?: boolean
}

/**
 * Create the vocabulary server for one glossary directory, ready to connect to any SDK transport.
 *
 * @param directory - Directory with the glossary JSON files
 * @param options - Which tools the server offers; every tool by default
 * @returns The SDK server, with the tool list and the tool calls of the vocabulary
 */
export function createVocabularyServer(directory: string, options: VocabularyServerOptions = {}): Server {
  const allowTool = options.allowTool ?? (() => true)
  const offered = tools
    .filter((tool) => allowTool(tool.name))
    .map((tool) => (options.remote === true && tool.name === "get_version" ? { ...tool, description: REMOTE_VERSION_DESCRIPTION } : tool))
  const server = new Server(versionInfo(), { capabilities: { tools: {} } })
  server.setRequestHandler(ListToolsRequestSchema, () => ({ tools: offered }))
  server.setRequestHandler(CallToolRequestSchema, (request) =>
    allowTool(request.params.name) ? callTool(directory, request.params) : failure("This tool is not offered by this server."),
  )
  return server
}

export function callTool(directory: string, params: unknown): ToolResult {
  const record = params as { name?: unknown; arguments?: unknown } | undefined
  try {
    const glossary = new Glossary(directory)
    if (record?.name === "lookup_term") {
      const body = parseBody(lookupRequest, record.arguments)
      return reply(lookupTerm(glossary, body.language, body.term, body.tags))
    }
    if (record?.name === "lookup_terms") {
      const body = parseBody(lookupTermsRequest, record.arguments)
      return reply(lookupTerms(glossary, body.language, body.terms, body.tags))
    }
    if (record?.name === "exists_in_text") {
      const body = parseBody(classifyTextRequest, record.arguments)
      return reply(existsPhrase(glossary, body.language, body.text, body.tags))
    }
    if (record?.name === "classify_text") {
      const body = parseBody(classifyTextRequest, record.arguments)
      return reply(classifyPhrase(glossary, body.language, body.text, body.tags))
    }
    if (record?.name === "write_terms") {
      return reply(writeBatch(directory, record.arguments))
    }
    if (record?.name === "delete_terms") {
      return reply(deleteBatch(directory, record.arguments))
    }
    if (record?.name === "get_version") return reply(versionInfo())
    if (record?.name === "migrate_glossary") {
      const body = parseBody(migrateRequest, record.arguments)
      return reply(migrate(directory, body.language, body.write))
    }
    if (record?.name === "audit_glossary") {
      const body = parseBody(auditRequest, record.arguments)
      return reply(auditGlossary(directory, body.language))
    }
    if (record?.name === "init_glossary") {
      const body = parseBody(initRequest, record.arguments)
      return reply(initGlossary(directory, body.language))
    }
    return failure("Unknown tool.")
  } catch (error) {
    return failure(error instanceof Error ? error.message : "Invalid value.")
  }
}

function reply(value: unknown): ToolResult {
  return { content: [{ type: "text", text: JSON.stringify(value) }] }
}

function failure(text: string): ToolResult {
  return { content: [{ type: "text", text }], isError: true }
}

async function main(): Promise<void> {
  const { glossary } = readOptions(process.argv.slice(2))
  await createVocabularyServer(glossary).connect(new StdioServerTransport())
}

if (isMain(import.meta.url)) await main()
