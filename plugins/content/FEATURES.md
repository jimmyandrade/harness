---
locale: en
---

# content

Skills of the `content` plugin, for brand content: copywriting, post captions, carousels, Reels, video scripts, content ideas, polls, content calendar and campaigns, comments on posts, analysis of social profiles, and visibility in search and AI answers. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### coletar-interacoes-do-instagram
- **Stability**: experimental
- **Description**: Collect and register who viewed, liked, answered or voted in an Instagram story of the brand itself, without changing anything on Instagram
- **Properties**:
  - Lives at `plugins/content/skills/coletar-interacoes-do-instagram/SKILL.md`
  - Reads viewers, likes and question box answers with a script in the page, and compares them with the total of the platform
  - Uses the mirroring of the phone only for what the page does not give, such as the votes of a poll, and the screenshots of the person when there is no mirroring
  - Keeps the date of the interaction apart from the date of the reading, and leaves the first one empty when the day is not certain
  - Registers one row per interaction in Notion with a script that shows the plan first, writes only with `--write`, and creates nothing on a second run
  - Links each vote to its poll option and gives it the next position in that option, when the project has a list of options
  - Leaves for the person a handle with two profiles, a vote without a registered option, a vote that differs from the registered one, and a story without a content page
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The page script reads every page, says when a reading is incomplete, and stops at the first refusal
  - [x] The Notion script never uses the time of the reading as the time of the interaction

### comentar-em-post
- **Stability**: experimental
- **Description**: Comment on another account's post on behalf of the brand, such as a fair, a partner or a media outlet
- **Properties**:
  - Lives at `plugins/content/skills/comentar-em-post/SKILL.md`
  - Does not write the caption of the brand's own post, reply, like, or comment on a code review
- **Test Criteria**:
  - [x] The skill is present at that path

### criar-anuncio-em-rede-social
- **Stability**: experimental
- **Description**: Set up, check, and follow a paid ad on a social network, such as a boosted post, up to the draft that the person publishes
- **Properties**:
  - Lives at `plugins/content/skills/criar-anuncio-em-rede-social/SKILL.md`, and starts at version 0.1.0
  - Looks for an active ad or a pending draft of the same post, from anyone with access to the account, before setting one up
  - Compares the products shown on each slide with the tagged ones, and the store with the catalog, before any money goes in
  - Checks the balance, the tax, the spending limit, and the daily minimum, and never raises the budget
  - Turns off the defaults that nobody chose, such as creative variations and the expansion beyond the target place
  - Stops before the button that publishes, because it accepts the terms and the charge
  - Reads the ad on the platform after an approval notice, and says what differs from the draft
  - Does not create the artwork, plan the content campaign, or publish the ad
  - Reads the delivery while the ad runs, and warns when an active ad is barely shown
  - Assumes that the person has never run an ad, and opens with what they need to do now, even when that is nothing
  - Names the campaign, the ad set, and the ad after the post, the objective, and the dates, and opens each name with the post ID from the content database in brackets
  - Explains the "Review and publish" button and its number, and which ad each pending edit belongs to
  - Leaves no draft behind: compares each one with the live ad, says what it changes, and discards it only after a yes
  - Records each published ad in the ad list, one property per fact and never in the page body, with the results as measurements linked to the ad
  - Says which ad the spend belongs to, and that the amount is approximate while results are processed
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A whole ad is set up with the skill

### criar-imagem-para-rede-social
- **Stability**: experimental
- **Description**: Create a ready-to-publish image for the feed, Stories, or an ad, with composition, embedded text, and visual identity
- **Properties**:
  - Lives at `plugins/content/skills/criar-imagem-para-rede-social/SKILL.md`, and starts at version 0.1.0
  - Fills the `pedido-de-imagem-para-rede-social` template and generates through gerar-imagem-com-ia
  - Reviews contrast, spelling, format, and identity before delivering, and never invents a commercial condition
  - Notes what the person said about each photo and where it was published in the description of the photo, or in a comment on it when the account cannot edit the description
  - Shows a labeled before and after of the piece before asking to swap a photo, and checks where the photo was already published
  - Picks and states the background color of each sticker, and shows the options side by side when it is not chosen yet
  - Delivers each story as a complete `entrega-de-story` block, with the day and time, the file, the caption, the product tag, and the sticker, and repeats the whole block in every message about a story not yet published
  - Saves the final image as a lossless PNG at the exact size of the format, or as JPEG when the publishing API requires it, and checks it against `Aparelhos de publicação`
  - Keeps each story sticker at the size and place of `Espaço das figurinhas nos Stories`, and fits the art around it, never asking for a smaller sticker, with an empty drawn placeholder that also names the file
  - Leaves one file to publish in the media property of each story, and the other versions in the reference media property
  - Names the product of the sticker, with its catalog link, in every story delivery
  - Sends the sheet of pieces in the same message that asks for approval
  - Follows `Linha editorial das peças`, writes a deadline with its date, and tags only products in stock
  - Writes the feedback on each photo, and where it was published, in `Registro das fotos`, without removing what is there
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real image is created with the skill

### criar-carrossel-do-instagram
- **Stability**: experimental
- **Description**: Create, review or register an Instagram carousel or single-image post, with its slides, caption, credits and collabs
- **Properties**:
  - Lives at `plugins/content/skills/criar-carrossel-do-instagram/SKILL.md`
  - Asks for the topic, and whatever else is missing, before writing, and merges into an existing post unless the person asks to replace it
  - Compares the 7-day window with the goal of the format and says which objective the post serves, without blocking the registration
  - Makes the slides in `Slides em vídeo` a video, and says which one still has none
  - Never tells the public that the brand is testing or validating a piece
  - Keeps the final media in the media property, in publishing order, and only text in the page body
  - Asks in each carousel, through `Chamada para arrastar`, whether the first two slides call the person to swipe, as a video or with an arrow, and takes the word from the vocabulary of the brand
  - Draws that call with a script that keeps the photo still and brings in only the edge of the next slide
  - Writes an alternative text for every slide, videos included, that carries the idea of the post, shows all of them for approval, and keeps the approved ones in the record of the post
  - Fills the page from the briefing `plugins/content/assets/templates/carrossel-do-instagram.md`, with one author profile, the hashtag count of the format record, a required date and time, and the human caption left intact
  - Keeps the callouts with instructions for the AI in the page
  - Does not cover a Reel or a Story, register only the idea, plan the calendar, or publish the post
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The script moves nothing but the arrow and the edge of the next slide, and never replaces the source image

### criar-enquete
- **Stability**: experimental
- **Description**: Suggest a poll or question to learn about the audience of a business, with its learning goal, options, and the decision it supports
- **Properties**:
  - Lives at `plugins/content/skills/criar-enquete/SKILL.md`
  - Reads the optional content model list of the project, when it has one, and uses a registered idea before creating a new one; without the list, it creates the idea from scratch without asking for a name, which it marks as not yet consolidated
  - Sends a survey with several questions in a form to `criar-formulario-de-pesquisa`
  - Requires a learning goal about the audience, adjusts or swaps a question that only moves the community, and drops options that do not fit the business
  - Without a goal, draws an adherent idea and says it is an exploratory suggestion, or stops asking only for the missing data
  - Applies `Canal padrão` and `Localidade-alvo` when the request has none, and says the values it assumed
  - Takes the options for a city from the list of localities, with "other city" as a valid option
  - Does not repeat a recent question without spacing or variation
  - Delegates the final wording to `redigir-com-tom-de-voz` and the sending to `enviar-mensagem-no-whatsapp`, only with the person's yes
  - Registers only on request, through `registrar-enquete`, and keeps the text of a published poll as it was published
  - Does not write the final copy, publish, register the idea or the post, or define the campaign
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the final copy, publishing, registering the idea or the post, and defining the campaign

### criar-ideia-de-conteudo
- **Stability**: experimental
- **Description**: Register a social content idea before it becomes a scheduled post
- **Properties**:
  - Lives at `plugins/content/skills/criar-ideia-de-conteudo/SKILL.md`
  - Reads the list of content ideas, its property names, and its status options from the data mapping of the project
  - Reads the reference behind a link before creating the page, without interacting with it, and says when it could not be read
  - Writes the idea with the draft status, the scene in the description, and the reference link in the original content URL
  - Keeps what belongs to the original content apart from the idea for the business
  - Finds an idea already registered by the content code in the link, ignoring tracking parameters, and offers to complete it when it holds only the link
  - Reads the list of posts, when there is one, and says how the idea differs from a post on the same subject
  - Sets the capture date to the registration instant, including the time, so ideas captured on the same day stay distinct, and leaves the planned date empty unless the person gave a date
  - Shows a similar idea that points to other content, and still creates this one
  - Writes dates in the reply with `Formato da data com dia da semana`
  - Does not create a page in the list of posts, write a caption, schedule the post, register a profile, or create a task
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses publishing the post, writing the caption, scheduling the post, registering the profile, and creating the task

### definir-campanha-de-conteudo
- **Stability**: experimental
- **Description**: Create, review, follow, resume, or close a content campaign, and record where it stopped, including promoting a topic to a campaign
- **Properties**:
  - Lives at `plugins/content/skills/definir-campanha-de-conteudo/SKILL.md`
  - Reads the list of content campaigns and its property names from the data mapping of the project, with the list of posts and the list of significant dates when the mapping has them
  - Anchors the window on a significant date, moves a past reference date to its next occurrence, and avoids overlapping another campaign or another dated narrative
  - Writes the strategy in the page body, with weekly stages that each carry an editorial role, suggested content, and metrics, and sends the promise and the call to action to `Habilidade de tom de voz`
  - Keeps the status in line with the window, and records the origin when a post topic becomes a campaign without deleting that post
  - Starts the editorial goal from `Referências da estratégia de conteúdo`, and any reference the person gives
  - Leaves the posts of the campaign to planejar-calendario-de-conteudo
  - Links each post to at most one campaign through a relation, and proposes creating the relation when the lists do not have it
  - Tells a campaign from a single post, and searches by theme, collection, opportunity and date before creating one
  - Records where the campaign stopped on its page and on its posts, with the files attached, so another session, account, or person resumes it without the conversation or the local folder
  - Answers what is still pending from the page of the campaign, and fixes the page before answering
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the campaign posts, checking the calendar mix, writing the script or the caption, and registering the significant date

### definir-reel-do-instagram
- **Stability**: experimental
- **Description**: Create, review, complete, or register an Instagram Reel in the list of posts
- **Properties**:
  - Lives at `plugins/content/skills/definir-reel-do-instagram/SKILL.md`
  - Reads the list of posts, the list of content formats, and their property names from the data mapping of the project
  - Finds the Reel format record by `Formato do Reel`, or, when it is empty, searches the list of formats for the Instagram Reel and asks when it finds more than one
  - Gets the script from definir-roteiro-de-video and sends the caption wording to `Habilidade de tom de voz`
  - Links the Reel to one or more narrative axes from the list of narrative axes, and takes the name, date, time, and address of an event from the event page
  - In an event Reel, makes the lines and the caption each say on their own what happens, the date, the time, the address, why it is worth going, and the action, without relying on comments or outside context
  - Writes a caption that complements the video, fits the caption limit of the format, and ends with one main call to action tied to the goal, naming the action and where to do it, on the same path as the call to action of the video and with a destination that exists when the post goes out
  - Puts hashtags in their own property, at the ideal count of the format without passing its maximum, or up to 5 when the format has none, each tying the topic to the niche of the profile
  - Counts the Reels in the 7-day window that starts on the posting date against the minimum and maximum goals of the format, shows the other formats in that window, and suggests another date without blocking
  - Compares the Reel with the posts of the 7 days before and after, so the same topic, axis, or narrative does not repeat in a row, and states the goal it serves from `Referências da estratégia de conteúdo`, a page in the data source or other references with the original content strategy, or from the person, asking before writing when there is none
  - Writes the caption only to the AI caption, keeps the human caption, keeps the notice that opens the page body, and writes the script below it
  - Answers in the output template `plugins/content/assets/templates/reel-do-instagram.md`, one heading per page property plus the body, with the human caption left empty
  - Links exactly one author profile, the one that publishes, and records a collab in the editorial notes instead
  - Keeps one page per Reel, links the format and the author profile as relations, keeps counts and checks out of the page body, lists a value without a mapped property at the end instead of writing it in the body, and reads the page again after writing
  - Reviews an existing Reel by reading the whole page first, shows the before, the after, and the gain for each changed item, treats body text without clear authorship as human, and replaces human text only with a yes for that passage
  - Follows `Arquétipos da marca` or records the persona as inferred in the editorial notes, and does not invent the profile, the speaker, the date, or the format limits
  - Reads the whole project instructions before writing, not only the parameters, and starts from the default definitions of the business and its founder when the request does not name the author profile, the speaker, or the persona
  - Takes the default author profile from the Instagram profile linked to `Empresa do negócio` in the list of companies, or, with `Perfis por praça` set to `sim`, from the list of social profiles by the place of the Reel, and asks when either is missing
  - Defines the voice before writing or changing the script: the speaker owns the lines, the author profile owns the caption, the delivery notes name the speaker, the call to action points to the author profile, and only the profiles the person named are tagged
  - Writes for people who do not follow the profile yet: teaches one thing, signs as the brand and gives a reason to follow
  - Says where a finished video goes against `Linha editorial das peças` before proposing a date
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing words in the tone of voice, registering only the idea, publishing the post, and creating a carousel

### editar-video-curto
- **Stability**: experimental
- **Description**: Assemble the preview and edit a short video from the person's recordings
- **Properties**:
  - Lives at `plugins/content/skills/editar-video-curto/SKILL.md`
  - Assembles a vertical preview with `scripts/render_video_preview.py`, with on-screen text, overlaid images and an optional cover, sized by `Quadro da prévia de vídeo` and styled by `Estilo da prévia de vídeo` and `Estilo da legenda de fala`
  - Checks where the face is in each cut and places the text above or below it, inside `Zonas do Reel`, splitting two sentences into two blocks when that leaves the face clear
  - Uses `Zonas do TikTok` for a TikTok video and `Zonas de várias redes`, the safest margin of each side, when one video goes to more than one network, centring the text between the side margins, and checks every caption of the final version, old projects included, before exporting
  - Shrinks the font instead of wrapping a line, and draws one frame of each cut with the zones over it
  - Converts an HDR original to SDR with the Apple tone mapping before the preview, the edit and the export
  - Uses PNG text only in the preview, and the native text elements of the editor in the final version, keeping images for the brand mark
  - Never animates the entrance of a spoken caption, keeps it at the smallest size still readable on a phone, and gives the lettering a heavier and larger look with a shadow and no box
  - Ends with the last line alone until the fade, then the farewell and the brand mark together on black, proposes a 9:16 cover, a frame or a photo of the same occasion, with the essentials inside the central 3:4 and the colour of the video, and leaves publishing to the person
  - Fixes a coloured light on an adult's face on the cover or photo with an AI image edit that changes only the light colour and keeps the identity, says there is no validated method for video, and keeps a subtle background vignette
  - Warms the present-day parts, leaves a part with a past-time effect as it is, and keeps a flash between scenes short
  - Proposes one track per part of the story from the royalty-free library of the editor, under the lines, and asks the person to listen before approving
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the script or the caption, publishing, and generating video with AI

### definir-roteiro-de-video
- **Stability**: experimental
- **Description**: Write, review, or adapt a ready-to-record script for a short video
- **Properties**:
  - Lives at `plugins/content/skills/definir-roteiro-de-video/SKILL.md`
  - Writes the full lines scene by scene, with a hook in the first 3 seconds, time ranges, on-screen text, and each line in a blockquote after a specific bracketed delivery note that names the speaker, tone, pace, volume, stressed word, and pause
  - Puts the recording part first and short, and keeps delivery notes, scene actions, and recording direction out of the lines, the on-screen text, and the caption
  - Adapts a reference script by keeping its structure and narrative triggers and changing the literal theme, with real and verifiable people and a source link for every fact
  - Gives a workable way around each likely obstacle to recording, such as unlicensed audio or someone who does not want to appear
  - Ends with why the script will work, and follows `Arquétipos da marca` or marks the persona as inferred
  - Reads `Referências da estratégia de conteúdo`, and any reference the person gives, before writing, so the script serves the brand's content strategy
  - Sends the wording to `Habilidade de tom de voz`, and leaves the caption and the post to the skill that called it
  - Uses a video benchmark from `Referências de roteiro de vídeo`, when there is one, as the required structure, and shows which step of it each scene repeats
  - Writes a hook that pays off in the same video, a contrast, a turn, an applicable moral and a minimum version to record
  - Takes the story of a person from `extrair-historia`, without changing its facts or its moment of change, and places the message right after the emotional peak
  - Writes the line breaks of the on-screen text by meaning, never splitting a hyphenated word, and leaves the preview, the zones and the final edit to editar-video-curto
  - Follows `Linha editorial das peças` in the scenes, the lines, and the on-screen text
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing words in the tone of voice, writing the caption, registering the post, and generating the video with AI

### diagnosticar-visibilidade-em-ia
- **Stability**: experimental
- **Description**: Diagnose what the brand lacks to show up, be cited and be recommended in search and in AI answers in a season, such as Black Friday or Christmas
- **Properties**:
  - Lives at `plugins/content/skills/diagnosticar-visibilidade-em-ia/SKILL.md`
  - Does not measure the numbers, change the store, decide paid media, or set the goal
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-copywriting
- **Stability**: experimental
- **Description**: Write text that attracts, converts, or sells from real hooks of the brand, as options the person chooses from
- **Properties**:
  - Lives at `plugins/content/skills/escrever-copywriting/SKILL.md`
  - Answers three questions before writing: what the reader must understand to act, how the text connects with them, and whether it makes them feel something
  - Reads real hooks from `Fontes de ganchos` and the `Banco de copywriting` in the project instructions, and asks for the source when it is empty
  - Delivers 2 or 3 angles, each with the hook, its source, and why it attracts someone who does not know the brand, in the `opcoes-de-copywriting` model
  - Rejects text that sounds like copy, such as generic phrases, empty invitations, and promises nobody agreed on
  - Turns a fact the source does not confirm into a question, and says what was left unchecked when there is no time
  - Follows `extrair-historia` first when the hook is the story of a person that the base does not hold structured
  - Sends the chosen text to `redigir-com-tom-de-voz` and, for a post, to `escrever-legenda-do-post`
  - Does not set the brand voice, format the post caption, publish, or decide for the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing the brand voice, formatting the caption, publishing, and deciding for the person

### escrever-legenda-do-post
- **Stability**: experimental
- **Description**: Write and review the caption of a post on any network, with the character limit, hashtags, main call to action, event data and credits
- **Properties**:
  - Lives at `plugins/content/skills/escrever-legenda-do-post/SKILL.md`
  - Does not choose the words of the brand voice, write the script, or publish the post
  - Reads in full what the project's knowledge base says about the network before writing, and links each source
  - Fits the hook in the part the network shows before "more", and shows that part in the answer
  - Checks whether the post is already out before writing and compares the published caption with the suggested one
  - Credits who wears the product and who took the photos, and keeps a product that is not for sale in the credits at the end
  - Says in one line that the post has alternative text, only when every image has it
  - Takes the tagged location from the record of the recording and asks for a chosen cover before the post goes out
  - Shows `Diferencial da marca`, when set, on product posts
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-press-release
- **Stability**: experimental
- **Description**: Write and review the press release of a song, an album, a show, or an artist from confirmed facts
- **Properties**:
  - Lives at `plugins/content/skills/escrever-press-release/SKILL.md`
  - Asks what the sources do not answer before writing, all at once
  - Delivers in the `press-release` model, with ten parts from the photo to the closing, and changes them for a song, a show, or an artist
  - Turns an award, a number, a quote, or a date with no source into a question
  - Accepts praise only inside a press quote, with who said it and where it was published
  - Leaves out membership in an industry association and who handles the phonographic production, unless the opportunity or the outlet requires it
  - Takes the story of the artist from `extrair-historia`, and sends the wording to `redigir-com-tom-de-voz`
  - Does not write text that sells, write a biography, send the release, or publish it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses text that sells, a biography, and sending the release

### extrair-historia
- **Stability**: experimental
- **Description**: Draw out the story of a person, of someone they serve, or of a news item with questions until the moment of change shows up, and deliver it structured for the format skills
- **Properties**:
  - Lives at `plugins/content/skills/extrair-historia/SKILL.md`, with `storytelling` as an alias
  - Reads the method in `Fontes de storytelling`, including image files, and never swaps it for a generic formula
  - Picks the mode from the request and the material: collect, adapt, cut, repurpose, or diagnose, and confirms a sequence when more than one fits
  - Asks for the audience and the exposure limits before assembling the story
  - Digs only for the moment of change, small, internal and universal, and treats material without it as a report
  - Never invents a fact, a line, a feeling or a sensory detail, and stops when the pain has no safe distance yet
  - Assembles the opening, the bridge with eight elements and the closing, and writes in the `Pessoa da narração`
  - Points out the two or three weakest spots with rewrite options, and two physical signatures for each named emotion
  - Delivers in the `historia-estruturada` model and suggests a few follow-ups, each with the skill that does it
  - Does not write the script, the caption or the carousel, choose the brand voice, or publish
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the script, the caption or the carousel, choosing the brand voice, and publishing

### medir-visibilidade-em-ia
- **Stability**: experimental
- **Description**: Measure sessions, orders and revenue from AI and the brand's visibility in AI answers, month by month and against the same season of the year before
- **Properties**:
  - Lives at `plugins/content/skills/medir-visibilidade-em-ia/SKILL.md`
  - Does not decide what to change on the site, measure only traditional search, or set the goal
- **Test Criteria**:
  - [x] The skill is present at that path

### planejar-calendario-de-conteudo
- **Stability**: experimental
- **Description**: Suggest what to post, plan a week or a campaign, announce an event across posts, or check the calendar mix
- **Properties**:
  - Lives at `plugins/content/skills/planejar-calendario-de-conteudo/SKILL.md`
  - Reads the list of posts, the list of content formats, the list of narrative axes, and the optional supporting lists from the data mapping of the project
  - Checks what already exists, what is planned, and what can be reused before it suggests a new topic, and cites the page behind each suggestion
  - Counts only a published status or a post URL as published
  - Uses `Referências da estratégia de conteúdo`, and any reference the person gives, as a source behind each suggestion
  - Shows the mix by format against the 7-day goals, by narrative axis, and by narrative, and does not put two narratives in the same week
  - Treats a content campaign as occupying its window from start to end, even before it has posts, and assigns a post to a campaign by its relation when the mapping has one, or by its date inside the window
  - Builds an event sequence before the event from the event page, with pieces ready for sale only, and each post says on its own what happens, the date, the time, the address, why it is worth going, and the action
  - Proposes the author profile of each post from the profiles linked to `Empresa do negócio`, by the channel of the format, or by the place of the post or event when `Perfis por praça` is `sim`
  - Creates nothing before the person approves, and sends each approved Reel to definir-reel-do-instagram
  - Investigates scheduled, past and reusable content before any new idea, and counts as published only a post with proof
  - Dates a late post by the day it goes out, past `Tolerância da virada do dia`, and fixes the date everywhere it appears
  - Cleans up overdue planned posts, keeps story sequences at `Stories por sequência` and shows format and channel on every row
  - Reads on the network whether a post is out and at what time, and asks only when the account that published cannot be read
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the script, the caption, or the Reel post, registering only the idea, and publishing

### publicar-post-no-instagram
- **Stability**: experimental
- **Description**: Set up an approved carousel or single image on the Instagram website and publish it after the person says yes
- **Properties**:
  - Lives at `plugins/content/skills/publicar-post-no-instagram/SKILL.md`, and starts at version 0.1.0
  - Checks that the post is not out yet and that the open account is the one that publishes
  - Fills the caption and the alternative texts with a script in the page and reads them back, without pressing any button
  - Compares the thumbnails with the approved order before the alternative texts, because going back a step can repeat a slide and erases the texts
  - Shows the whole set and publishes only after a yes to it, with a single press
  - Does not create the artwork or the caption, publish a Reel or a Story, or boost the post
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The page script still finds the field of each slide after it has text, and writes nothing when the count differs
  - [ ] A whole carousel is published by running the skill. Its steps come from a carousel published before the skill existed

### registrar-enquete
- **Stability**: experimental
- **Description**: Register the options of a poll together with its post, one page per option with the exact text
- **Properties**:
  - Lives at `plugins/content/skills/registrar-enquete/SKILL.md`
  - Uses the output model `registro-de-enquete`, for the option and the vote
  - Reuses an option with the same exact text across profiles and cities, and keeps the posts it already had
  - Stops when an option is not legible, and does not complete the poll with a guess
  - Keeps the results out of the post: each vote is an interaction, and the total is calculated in the option
  - Proposes the list of options when the business has none, never inside a page
  - Keeps an option published with a typo as it went out, and records the agreed text in its own field
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses suggesting the poll and collecting the votes

### responder-comentario
- **Stability**: experimental
- **Description**: Answer the comments without a reply on the person's or the brand's own posts, in a way that keeps the conversation going
- **Properties**:
  - Lives at `plugins/content/skills/responder-comentario/SKILL.md`
  - Before answering, and by a parameter that the call can override, registers the missing social profiles without duplicates, records the interactions with who made them, measures the post, and checks that each profile was profiled for tone of voice
  - Before drafting, learns each person's relationship with the poster, reading the public profile only as an exception, and saves it in the record and in the notes of the social profile
  - Never raises a topic the person did not see or hear, asks about an unknown family, asks what a close person would already know, or sounds like a campaign or a demand
  - Validates the comment and asks a short open question, never a yes-or-no one, which may be about the brand or the people behind it, and never answers with only an emoji
  - Likes every comment that already has our reply, without asking for a separate yes
  - Reads the brand archetypes before replying for a brand, and follows the heaviest one with touches of the others
  - Uses the network's professional inbox when there is one, and records dated facts about each person in an internal note, never a deduction or sensitive data
  - Asks for two or three sample answers before drafting many, and does not take a sample as a yes to publish
  - Shows every answer in full and publishes only after a yes, from the profile that published the post
  - Reloads the post after each answer to check that it is inside the conversation, and redoes a detached one only once, after a yes
  - Proposes one personal thank-you direct message per person who commented, within the limit of the network, with a yes of its own
  - Offers the tone of each conversation to perfilar-tom-de-voz after the notes, by a parameter that asks first because of the cost
  - Records what it learns in the knowledge base of the business when it is connected, also for who only commented, and in the inbox note otherwise
  - Reads the Meta Business Suite inbox with a tested page script. Two of its functions publish a reply and send a direct message, each for one person, after the yes, and they stop on another person, a draft, or a repeated call
  - Does not comment on another account's post, answer received direct messages, or moderate
- **Test Criteria**:
  - [x] The skill is present at that path

### analisar-perfil-social
- **Stability**: experimental
- **Description**: Analyze the social profile of a person, brand, fair, or event for aesthetics, values, audience, and brand risk, and return a fit verdict
- **Properties**:
  - Lives at `plugins/content/skills/analisar-perfil-social/SKILL.md`
  - Reads the brand positioning from the project instructions, and when it is missing asks once where it is and stops without scoring
  - Reads the profile through capturar-perfil-social, which returns the evidence with a date for each item and the limits of the reading, and writes those limits in the analysis
  - On a complete analysis of a fair or event, reads and analyzes each profile credited as organization, realization, or production, and registers the support profiles without reading them
  - Chooses the sections of the perfil-social output model by profile type, and leaves out the product fit and approach sections for a brand, fair, or event
  - Cites the post or highlight and its date for each signal, and writes an ambiguous item as a hypothesis with the possible readings, never as the intent of the person
  - Scores aesthetics and values and discourse separately, lists up to 5 green and 5 red signals, a one-sentence summary, and a next step that names the axis that weighed
  - States what the profile does not show, such as the presence at the venue of a fair or event
  - Returns the analysis in the reply and, when the publish parameter is on, also publishes it in the destination parameter, by default inside the notes of the meeting block on the profile's page in the social profile list of the project data mapping, so the block summary can read it, with the link in the reply
  - Moves an earlier analysis found loose in the page body or in a property into the merged one, and removes it from the old place only after checking the new text
  - Publishes on the page of the profile of the analyzed channel, never on the person's or company's page, because the reading changes from one channel to another
  - Registers a profile that has no page with definir-perfil-social before publishing, and, when the page already has an analysis, follows a parameter: ask, merge, replace, never replace, or automatic
  - When merging, writes one analysis with the new date, keeps the post and date of each signal, follows the reading that covered more of the profile when the scores differ, and records the earlier scores with their date
  - Checks that the handle opens before reading, looks for the official profile cited on the opportunity page when the list only has an alias, says when the profile is the venue and not the fair, and reads with the browser account that is already signed in without asking for a login
  - Does not complete a name it could not read in a capture
  - Concludes the analysis without reading the decision, verdict, curation note, or earlier analysis of the profile, fair, or opportunity, and only afterwards fills a separate comparison with the decision, without changing a score to match it
  - Counts a list before writing a number, and writes only the dates it read, or the month or age the platform shows, except a birth date, which it calculates from the birthday and the age completed on it and marks as deduced
  - Returns the analysis without publishing, and says so, when the social profile list is not in the connected workspace
  - Says it did not analyze a private, blocked, or missing profile, and does not infer aesthetics or values from a name
  - Does not register the profile, measure metrics in depth, or write the approach message
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the profile, in-depth metrics, and writing the approach

### capturar-perfil-social
- **Stability**: experimental
- **Description**: Capture the content of a social profile, such as an Instagram one, and return the evidence with the date of each item and the limits of the capture
- **Properties**:
  - Lives at `plugins/content/skills/capturar-perfil-social/SKILL.md`, split from analisar-perfil-social, with the alias ler-perfil-social, which calls it before it scores
  - Reads only the profile, never a decision, curation note, or earlier analysis, and only reads: whoever called concludes
  - Reads each parameter from its own entry, then from the analisar-perfil-social entry, where they lived before the split, so a project that set them there keeps working
  - Reads with the browser account that is already signed in, and when the channel opens behind a login notice stops, says what the login unlocks, and without it lists what was left out; never types the person's password
  - With the password manager credential tool in the session, offers the login through it after the person says yes; the person approves the item in the manager, the value goes straight into the page, and the skill never sees the password or the verification code
  - Reads the whole bio past the "more" cut, the bio link, the grid, the highlights, the pinned posts, and the configured number of recent posts, with captions and comments
  - Opens a sample of the highlights and decides from it whether to read the rest, lists a highlight whose frames open empty or black as not read, never infers its content from its title, and says when opening a highlight may show the logged-in account as a viewer
  - Reads the platform label and the like, comment, and share counters of each post, records an AI-content label as a signal with the post and date rather than an accusation, and checks what each counter is before using it
  - Reads a scanned document as images instead of counting it as read
  - Returns the limits of the reading: how many highlights and posts it opened, how many it only saw as thumbnails, the total of the profile, what each parameter did, and which account read
  - Says it did not read a private, blocked, or missing profile, and does not infer anything from a name
  - Does not score the profile, register it, or publish
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses screenshots of a screen, scoring, registering, and publishing

### definir-link-rastreavel
- **Stability**: experimental
- **Description**: Build, review, or fix the UTM parameters of a link by the standard meaning of each parameter, with no internal id or personal data
- **Properties**:
  - Lives at `plugins/content/skills/definir-link-rastreavel/SKILL.md`
  - Answers to the earlier names `definir-link-utm`, `definir-parametros-utm`, `definir-rastreio-de-link`, and `gerar-link-com-parametros-utm` through `metadata.aliases`
  - Reads the allowed sources and mediums from a field of a data source in the connected workspace when the project names one, or else from the parameter lists, and asks instead of inventing a value
  - Reads the own domains from parameters
  - Puts the internal role of a team member who promotes with their own profile in `utm_marketing_tactic`, from the `Táticas` list, with their public handle in the campaign name and never their name
  - Builds `utm_campaign` from the `Modelo do nome da campanha` template when the project sets one, dropping a bracketed part with its separator when its value is empty, and treats a generator, API, MCP or command line that builds the name another way as a failed check
  - Keeps `utm_term` empty except for a paid keyword or an automation keyword
  - Separates words in every value with one `Separador`, underscore by default, in every place that builds links (site, on-screen generator, API, MCP, command line), and converts slugs to it
  - Never puts an internal id (page, database, record, user, or CRM) or personal data in any parameter, and uses the public name, such as the event slug, in `utm_campaign`
  - Allows `utm_id` only for a public campaign id: one from an external platform, or one the project generates, which may combine the event with who promotes it (the brand, an artist, or an influencer); never a UUID or an id the site API returns
  - Keeps `utm_id` optional in a link generator, whether a screen, an API, an MCP, or a command line, and never fills it with the event id
  - Puts UTM on a link to the same site only when the `UTM em link no mesmo site` parameter says so, for sites whose next page forwards the UTMs to another site
  - Says "link to the same site" and "link to another site" instead of "internal link", which also names the internal area of a site
  - Reviews a link, a generator, or code and names each failed check, where it is, and the right value
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person
