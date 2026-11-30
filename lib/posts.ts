import automatedPosts from "@/content/automated-posts.json";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  sections: { h: string; p: string[] }[];
  tool: string; // tool slug to link to
  sources?: { title: string; url: string }[];
};

export const posts: Post[] = [
  {
    slug: "how-to-write-ai-video-prompts",
    title: "How to write AI video prompts that work",
    description: "A simple five-part formula for writing clear AI video prompts, with examples you can adapt for Kling, Runway, Veo, Sora and Seedance.",
    date: "2026-10-31",
    readMinutes: 4,
    tool: "ai-video-prompt-generator",
    sections: [
      { h: "Start with one subject and one action", p: ["Most weak AI video results come from prompts that try to do too much. A clip lasts a few seconds, so give it a single subject and a single action: a fox leaping through snow, a bottle rotating on glass, a drone rising over a coastline."] },
      { h: "Use the five-part formula", p: ["Write your prompt in this order: subject and action, setting, camera, lighting, style. For example: a lone astronaut crossing red dunes, an alien desert with drifting dust, slow drone shot gliding forward, low golden sunlight, cinematic film look.", "This order matches how models read prompts: what happens first, how it is filmed second, and how it looks last."] },
      { h: "Be concrete, not poetic", p: ["Replace abstract words with things a camera can see. Instead of a beautiful, emotional scene, write warm light on a woman's face as she looks out of a rain-streaked window. Specific nouns, materials and light direction give the model something to render."] },
      { h: "Set the format and keep clips short", p: ["Choose aspect ratio and duration before you generate. Vertical 9:16 suits Shorts, Reels and TikTok. Three to eight seconds is the most reliable range for coherent motion."] },
      { h: "Iterate one change at a time", p: ["If the result is close but not right, change one element, such as the camera move or the lighting, and generate again. This shows you which words control which parts of the output, and you will build a personal library of prompts that work."] },
    ],
  },
  {
    slug: "camera-movement-terms-for-ai-video",
    title: "Camera movement terms every AI video creator should know",
    description: "Learn the difference between zoom, dolly, orbit, crane, tracking and FPV shots, and when to use each in AI video prompts.",
    date: "2026-10-31",
    readMinutes: 4,
    tool: "cinematic-camera-movement-generator",
    sections: [
      { h: "Zoom versus dolly", p: ["A zoom changes the lens and keeps perspective flat. A dolly moves the camera through space, so the foreground and background shift against each other. If you want depth and a more cinematic feel, ask for a dolly. If you want a quick focus on detail, ask for a zoom."] },
      { h: "Orbit and tracking", p: ["An orbit circles the subject and is ideal for products and hero characters. A tracking shot follows a moving subject from behind, beside or in front, which suits walking, driving and running scenes."] },
      { h: "Crane and drone", p: ["Crane shots rise or fall smoothly and are common for openings and endings. Drone shots travel farther and higher, which makes them the natural choice for landscapes, cities and coastlines."] },
      { h: "Flythrough and FPV", p: ["A flythrough moves continuously through an environment, such as a forest or a building. FPV adds speed and agility, with sharp dives and turns. Use both sparingly, as fast moves are harder for models to keep stable."] },
      { h: "Add speed and purpose", p: ["Always state the speed: slow, steady or fast. Then say why. A slow push-in builds tension, while a fast whip pan creates energy. Naming the purpose helps models choose smoother motion."] },
    ],
  },
  {
    slug: "text-to-video-vs-image-to-video",
    title: "Text-to-video vs image-to-video: which should you use?",
    description: "Understand when to start from text and when to start from an image, with practical advice for getting consistent AI video results.",
    date: "2026-10-31",
    readMinutes: 3,
    tool: "image-to-video-prompt-generator",
    sections: [
      { h: "Text-to-video gives you freedom", p: ["With text-to-video, the model invents everything: subject, setting, lighting and motion. It is the fastest way to explore ideas and works well for scenery, abstract concepts and quick drafts."] },
      { h: "Image-to-video gives you control", p: ["With image-to-video you supply the exact look in a still image, and the prompt describes only the motion. It is the better choice for product shots, recurring characters, brand visuals and any project where consistency matters."] },
      { h: "A practical workflow", p: ["Many creators combine both. Generate or design a strong still image first, then animate it with a short motion prompt. Keep the motion subtle, use a slow camera move and tell the model to preserve the composition."] },
      { h: "Which prompt style to write", p: ["For text-to-video, describe the full scene: subject, action, setting, camera, lighting and style. For image-to-video, skip the visual description and focus on what moves, how the camera behaves and what must stay unchanged."] },
    ],
  },

  {
    slug: "plan-multi-shot-ai-video-sequences",
    title: "How to Plan a Multi-Shot AI Video Sequence",
    description: "Turn one creative idea into a coherent sequence by planning shot roles, continuity, reference frames, and transitions before generating clips.",
    date: "2026-11-19", readMinutes: 6, tool: "text-to-video-prompt-generator",
    sections: [
      { h: "Write the sequence before writing individual prompts", p: ["A short film, product story, or social advert usually needs more than one camera angle. Instead of asking one generation to show an entire story, write a simple beat sheet first: what the viewer sees at the beginning, what changes, and what image should end the sequence. Three clear beats are often enough for a short edit.", "Give each clip one job. An establishing shot introduces the place, a detail shot shows an important object, and an action shot communicates the main event. This division makes each prompt easier to understand and gives you more control in editing."] },
      { h: "Create a continuity note", p: ["Before generating, record the details that must remain stable: character appearance, wardrobe, product design, location, time of day, lighting direction, and color palette. Reuse the same wording in every relevant prompt. A compact continuity note is more useful than rewriting a long character or product description from memory.", "Keep screen direction in mind. If a person exits frame to the right in one shot, plan the next shot so the movement feels intentional. For a product, keep its orientation and defining details consistent unless the story calls for a deliberate change."] },
      { h: "Choose a reference strategy", p: ["When a platform supports reference images or start frames, use a clean approved image for important characters, products, and locations. A reference gives the model a visual anchor that text alone may not provide. For less important background shots, a written description may be sufficient.", "Do not assume that using the same text guarantees identical results across separate generations. Review faces, labels, proportions, and background details before using clips together. Regenerate or simplify a shot when a continuity error is distracting."] },
      { h: "Give every shot its own camera instruction", p: ["Avoid repeating the same complicated camera move in every clip. Use a wide static or slow-moving shot to establish the scene, a controlled push-in to emphasize a detail, and a tracking shot when the subject travels. One understandable move per clip is easier to direct and edit than several unrelated movements.", "Write the camera instruction separately from the subject action. For example: the cyclist rides past the market stalls; the camera tracks alongside at a steady speed. This makes it easier to adjust the movement without changing the story beat."] },
      { h: "Generate, review, and assemble", p: ["Generate the clips in story order, but do not assume the first result is the best take. Review each clip for subject consistency, motion, framing, and whether it communicates its assigned beat. Keep a simple shot list with filenames and notes so you can identify the strongest version.", "Assemble the clips in an editor and use cuts, sound, and timing to create rhythm. If two shots do not connect, try changing the end pose or direction of movement in one clip, or insert a neutral detail shot. Generate only the missing shot rather than rebuilding the entire sequence."] }
    ]
  },
  {
    slug: "ai-product-video-prompts-that-show-material-and-detail",
    title: "How to Write AI Product Video Prompts That Show Material and Detail",
    description: "A practical framework for product clips: define the hero object, control reflections, choose a camera move, and protect product geometry.",
    date: "2026-11-19", readMinutes: 6, tool: "image-to-video-prompt-generator",
    sections: [
      { h: "Start with a product shot objective", p: ["Decide what the viewer should notice before choosing visual effects. A skincare bottle may need to communicate its shape and finish; a watch may need a readable dial and metal texture; food packaging may need color and surface detail. Choose one hero feature for the clip instead of asking the model to showcase everything at once.", "If the product has a real design, use a clear reference image where possible. Describe the non-negotiable details, such as silhouette, cap shape, material, color, and label placement. Avoid relying on text alone to reproduce small brand marks or exact typography."] },
      { h: "Describe materials in observable terms", p: ["Replace broad phrases such as premium material with details a camera can show. Examples include brushed steel with fine directional grain, clear glass with controlled edge reflections, matte ceramic with a soft diffuse highlight, or translucent liquid with visible refraction.", "Lighting should reveal the material rather than overwhelm it. A large soft source creates broad reflections on glossy objects, while a narrow strip light can reveal curved edges. For dark products, add a subtle rim light so the silhouette does not disappear into the background."] },
      { h: "Keep reflections and backgrounds intentional", p: ["Reflective products can become visually confusing when the prompt asks for many bright lights, mirrors, and moving backgrounds at once. Use a simple studio environment and specify where the main highlight should travel. Keep the background quiet unless it contributes directly to the product story.", "For a lifestyle scene, describe only a few environmental details that support the product. A coffee maker might sit on a clean kitchen counter with soft morning window light; a travel bag might be placed beside a train window. The setting should not compete with the object."] },
      { h: "Choose a camera move that suits the shape", p: ["A slow quarter-orbit can reveal the side profile of a bottle or watch. A macro push-in can emphasize a texture or functional detail. A controlled pull-back can reveal the product in its environment. A locked camera is often best when the model struggles to preserve geometry.", "State the movement and speed plainly, then keep the product action simple. For example: the bottle remains upright and centered while the camera makes a slow quarter-orbit from left to right. Avoid combining a full spin, a fast zoom, a dramatic tilt, and a moving product unless each movement is essential."] },
      { h: "Protect the product and inspect the result", p: ["Include concise preservation instructions for the product's proportions, number of components, cap or lid, color, and label position. These constraints can help communicate priorities but cannot guarantee exact brand fidelity. Always inspect the generated frames before using them in a commercial campaign.", "Check for warped edges, changing labels, duplicated parts, unstable reflections, and sudden camera movement. If a defect appears, simplify the prompt and change one variable at a time. For accurate packaging or regulated product information, composite approved artwork in post-production rather than trusting generated text."] }
    ]
  },
  {
    slug: "a-repeatable-ai-video-prompt-testing-workflow",
    title: "A Repeatable Workflow for Testing and Improving AI Video Prompts",
    description: "Use controlled prompt tests, version notes, and a simple review scorecard to learn what actually improves your AI video results.",
    date: "2026-11-19", readMinutes: 5, tool: "ai-video-prompt-generator",
    sections: [
      { h: "Treat each generation as a test", p: ["When a result misses the target, it is tempting to rewrite the entire prompt. That makes it difficult to know which change helped. Keep a baseline prompt and change one meaningful variable per test: the action, camera movement, lighting, style, or duration.", "Use the same reference image and the same available generation settings when comparing versions. If several settings change at once, the comparison cannot tell you whether the wording or the settings caused the difference."] },
      { h: "Write a clear baseline prompt", p: ["Start with a subject, one visible action, a setting, a camera instruction, and a lighting or style direction. Avoid adding long lists of adjectives before the main action is clear. Save the exact wording so you can return to it if an experiment makes the result worse.", "A useful baseline is specific enough to evaluate. Instead of a person in a beautiful city, try a cyclist riding past a row of brick storefronts, side-tracking camera at a steady pace, overcast afternoon light. You can then test one change, such as a low camera angle."] },
      { h: "Use a small review scorecard", p: ["After each generation, rate the result against the goal rather than judging only whether it looks impressive. Useful checks include subject accuracy, action clarity, motion stability, camera behavior, visual consistency, and framing. Note the most important failure in plain language.", "A short note such as subject correct, camera too fast, background stable is more useful than a vague label such as bad result. It tells you what to change next and helps you compare outputs from different sessions."] },
      { h: "Keep a prompt version history", p: ["Save the prompt, platform, model or mode where known, date, relevant settings, and a short result note. Model versions and platform controls can change, so a prompt that worked once is not a guarantee that it will behave identically later.", "Organize saved prompts by purpose, such as product reveal, character movement, landscape, or camera test. Keep successful examples alongside failed experiments and the reason they failed. This turns trial and error into a reusable working library."] },
      { h: "Know when to simplify or switch workflows", p: ["If the subject changes shape, remove unnecessary actions and reduce camera movement. If the scene looks generic, add a concrete environmental detail or a more specific material. If a character must remain recognizable, consider starting from a reference image and using a restrained image-to-video motion prompt.", "If several controlled tests still fail, the limitation may be the selected model, reference image, or task rather than the wording. Try a different supported workflow and check the platform's current controls instead of endlessly lengthening the prompt."] }
    ]
  },

  {
    slug: "consistent-characters-and-scenes-ai-video",
    title: "How to Create Consistent Characters and Scenes in AI Video",
    description: "A practical workflow for keeping character identity, wardrobe, locations, lighting and screen direction consistent across AI-generated video clips.",
    date: "2026-11-30", readMinutes: 9, tool: "image-to-video-prompt-generator",
    sections: [
      { h: "Why consistency breaks between AI video clips", p: [
        "A video model generates each result from the information available in that generation. When you create separate clips, small differences can appear: a jacket changes shade, a hairstyle shifts, a prop moves to the other hand, or the room layout changes. Repeating a character name alone does not guarantee that the model will reproduce the same design.",
        "The most reliable approach is to reduce how much the model has to reinvent. Establish a clear visual reference, write a compact continuity description, keep each shot focused on one action, and review every generated clip before editing."
      ] },
      { h: "Build a character identity sheet before generating", p: [
        "Write down the details that make the character recognizable. Include approximate age range where relevant, face shape, hair, distinctive features, body proportions, clothing, footwear and one or two identifying accessories. Prefer observable details over broad labels such as beautiful, heroic or stylish.",
        "For example: “Mara, an adult bicycle courier with a short copper bob, a small mole below her left eye, a mustard rain jacket, charcoal trousers and a navy messenger bag.” Keep this exact wording in a saved continuity note. Do not add new adjectives to the description every time you write a prompt.",
        "Separate fixed identity from shot-specific details. Identity includes face, hair and wardrobe; shot-specific details include pose, expression, action and camera angle. This makes it easier to change the scene without accidentally redesigning the character."
      ] },
      { h: "Create and reuse a visual reference", p: [
        "If your video platform supports image references, character references or reusable assets, create a clean reference that clearly shows the subject. Choose a well-lit image with an unobstructed face, visible clothing and minimal motion blur. For a recurring character, a front three-quarter view is often a useful starting point; additional angles can help when the platform supports them.",
        "Use the reference feature provided by the platform rather than assuming a text description will lock the identity. OpenAI's Sora prompting documentation describes reusable character references, while its general guidance also explains how image inputs can anchor composition and appearance. Features and limits differ by product and model, so check the current controls in the tool you use.",
        "When no reference feature is available, use the same approved reference image as the starting frame for image-to-video shots where possible. This can preserve more of the initial design than asking a text-only generation to recreate it from scratch."
      ] },
      { h: "Write a continuity bible for the whole scene", p: [
        "A continuity bible is a short note that records what must not change. For a scene, list the location, time of day, weather, key props, dominant colors, light direction and important background details. For a character, list identity and wardrobe. Keep it short enough to paste into your working prompt notes.",
        "Example continuity note: “Old-town bakery interior, early morning, pale green tiled wall, oak counter on frame right, warm window light from camera left, soft steam near the espresso machine. Mara wears the mustard rain jacket and navy messenger bag in every shot.”",
        "Do not overload every prompt with the entire production bible. Include the details that matter to the current shot and use reference images for visual information the model can already see. The goal is to prevent contradictions, not to make the prompt as long as possible."
      ] },
      { h: "Plan shots that preserve screen direction and geography", p: [
        "Continuity is not only about a face or costume. Viewers also notice where people and objects are in the scene. If a character walks from left to right in one shot, a following shot should make the direction of travel understandable. If a coffee cup is on the counter to the character's right, avoid describing it on the left in the next clip unless the camera position has changed.",
        "Make a simple shot list before generating: establishing shot, medium action shot, close-up detail and reaction shot. Assign one main action and one camera move to each clip. This reduces the chance that a single generation will attempt several competing actions and makes it easier to replace one weak shot.",
        "For dialogue or interactions, note who is looking at whom, which hand holds an object and where each person stands. These small details help an editor identify continuity errors before the clips are assembled."
      ] },
      { h: "Use image-to-video for controlled motion", p: [
        "When the character design or scene composition is already approved, image-to-video is often a practical choice. The image supplies the visual starting point; the text prompt should concentrate on what moves, how the camera behaves and what should remain stable. Runway's image-to-video guidance recommends focusing prompts on subject action, environmental motion, camera motion, timing and direction rather than repeatedly describing everything already visible in the image.",
        "A restrained prompt is often easier to control than a long list of simultaneous movements. Try: “Mara glances toward the bakery door and takes two measured steps forward. Her mustard jacket and navy bag remain unchanged. The camera makes a slow, steady push-in; the background stays fixed.”",
        "If the result distorts the face or clothing, reduce motion, simplify the action, use a shorter clip or return to a cleaner reference. Prompt wording can guide a model but cannot guarantee perfect identity preservation."
      ] },
      { h: "A practical three-shot example", p: [
        "Shot 1 — Establishing: “Wide shot of the old-town bakery at dawn. Mara, wearing her mustard rain jacket and navy messenger bag, enters from frame left. Warm window light falls across the oak counter. Locked camera.”",
        "Shot 2 — Action: “Medium side view of the same courier, same short copper bob, mustard rain jacket and navy messenger bag. She places a paper parcel on the oak counter. Slow lateral tracking move from left to right; keep the bakery layout and warm morning light consistent.”",
        "Shot 3 — Detail: “Close-up of Mara's gloved hand placing the parcel beside a white ceramic coffee cup on the oak counter. Static camera, shallow depth of field, warm window light from frame left. Preserve the parcel's shape and the cup's position.”",
        "These prompts are an original planning example, not a guarantee that every model will reproduce the same person or prop exactly. Generate, inspect and select the best takes before editing."
      ] },
      { h: "Troubleshoot continuity errors systematically", p: [
        "If the face changes, use a stronger reference and reduce the number of competing character descriptions. If clothing changes, repeat the exact wardrobe note and check whether the source image clearly shows the outfit. If the location changes, simplify the background and anchor the shot with a reference frame.",
        "If the action becomes chaotic, reduce it to one movement and remove extra camera instructions. If the camera crosses the scene and confuses screen direction, specify the subject's direction of travel and the camera's position. Change one variable at a time so you can tell which adjustment helped.",
        "Keep a simple review checklist: face and hair, wardrobe, props, location, light direction, screen direction, action clarity and camera stability. Reject or repair a clip when an error distracts from the story rather than hoping the edit will hide it."
      ] },
      { h: "Frequently asked questions", p: [
        "Can AI keep the same character across multiple videos? Some platforms offer reference or character features designed for reuse. Without those features, repeating a detailed description and using consistent reference images can help, but results may still vary.",
        "Is text-to-video or image-to-video better for character consistency? Image-to-video is often easier when you already have an approved character image because the image anchors the opening composition. Text-to-video offers more freedom but asks the model to invent the appearance again.",
        "Should I paste the same long prompt into every shot? No. Keep a short identity and scene continuity note, then write only the shot-specific action and camera direction. Reuse exact key details and avoid conflicting additions.",
        "Can negative prompts guarantee a stable face? No. Negative prompts may help with selected artifacts on platforms that support them, but they cannot guarantee identity consistency. Reference inputs, simpler motion and careful review are more dependable parts of the workflow."
      ] }
    ],
    sources: [
      { title: "OpenAI — Sora 2 Prompting Guide", url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide" },
      { title: "Runway — Image to Video Prompting Guide", url: "https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide" },
      { title: "Runway — Gen-4 Video Prompting Guide", url: "https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide" }
    ]
  },
  {
    slug: "extract-ai-video-prompt-from-video",
    title: "How to Extract an AI Video Prompt from an Existing Video",
    description: "Learn a repeatable method to reverse-engineer a video into a useful prompt by analyzing shots, subject motion, camera movement, lighting, style and timing.",
    date: "2026-11-30", readMinutes: 8, tool: "ai-video-prompt-generator",
    sections: [
      { h: "What does it mean to extract a prompt from a video?", p: [
        "A finished video does not contain a single hidden prompt that can always be recovered. The clip is the visible result of creative decisions, model behavior, editing, sound design and sometimes several separate generations. “Extracting a prompt” is therefore better understood as reverse-engineering: observe the clip, describe what is visible and construct a new prompt that could produce a similar kind of shot.",
        "The goal is not to claim that you have recovered the original creator's exact wording. It is to build a practical description of the subject, action, setting, camera, lighting, visual style and timing. Treat the result as a new prompt hypothesis and test it in your chosen video model."
      ] },
      { h: "Step 1: Break the clip into shots", p: [
        "Watch the full clip once without pausing. Identify where the scene or camera setup changes. A cut, a new angle, a change in location or a large shift in subject action may indicate a new shot. Write down the start and end time of each shot.",
        "For a short clip, a simple table is enough: time range, subject, action, framing, camera movement and important background details. Do not try to describe every frame. Focus on the visual information that makes each shot recognizable.",
        "If the clip is one continuous camera move, describe it as one shot and note how the movement develops from beginning to end. If it contains several edits, write a separate prompt for each shot rather than forcing the entire sequence into one paragraph."
      ] },
      { h: "Step 2: Identify the subject and visible action", p: [
        "Name the main subject in concrete terms: a red delivery scooter, a ceramic perfume bottle, a child-sized robot or a lone hiker. Then describe the action using observable verbs. “Looks cinematic” is not an action; “the scooter accelerates past the camera and turns into a narrow street” is.",
        "Separate the subject's movement from environmental movement. A person may stand still while rain falls, fabric moves in the wind and traffic passes behind them. These are different motion layers and may need separate instructions.",
        "Avoid guessing details that the video does not show. If you cannot tell the material, location or time of day, describe what is visible rather than inventing a specific brand, city or production setup."
      ] },
      { h: "Step 3: Describe framing and camera movement", p: [
        "Estimate the framing first: extreme wide, wide, medium, close-up or macro. Then note the angle: eye level, low angle, high angle, overhead or over-the-shoulder. These choices often affect the result more than decorative adjectives.",
        "Next, decide whether the camera is locked, panning, tilting, tracking, orbiting, dollying, zooming, handheld or moving through the environment. Distinguish a camera move from subject movement. A person walking toward the lens is not the same as a camera pushing toward a stationary person.",
        "If the move is uncertain, use plain language: “the camera slowly moves closer” rather than assigning a technical term incorrectly. Add direction and speed only when they are clear from the clip."
      ] },
      { h: "Step 4: Reconstruct lighting, color and visual style", p: [
        "Look for the main light source and its quality. Is the scene lit by soft window light, hard midday sun, neon signage, studio strip lights or a warm practical lamp? Note whether shadows are soft or sharp and whether the subject is backlit or side-lit.",
        "Describe a small palette of visible colors rather than using a long string of style labels. For example: “cool blue shadows, warm amber highlights and muted concrete gray.” Add a style description only when it is supported by the image, such as documentary handheld footage, stop-motion clay animation or polished studio product film.",
        "Do not confuse a color grade with the physical lighting. A scene can have neutral daylight but a teal-and-orange grade. Record both separately when it matters."
      ] },
      { h: "Step 5: Note timing, transitions and sound", p: [
        "Estimate how long the subject action takes. Does the movement happen immediately, build gradually, pause, or finish in the final second? A useful prompt describes a few clear beats rather than a vague instruction to move naturally.",
        "Record transitions separately from generation prompts. A whip pan, match cut, dissolve or hard cut may have been created during editing rather than by the video model. If you need a multi-shot result, generate individual shots and assemble them in an editor.",
        "If sound matters, note whether the clip contains dialogue, ambient sound, music or a specific effect. Do not assume every video generator can produce audio; add sound instructions only for a platform and workflow that support them."
      ] },
      { h: "A practical reverse-prompt example", p: [
        "Imagine a five-second clip showing a glass perfume bottle on a dark stone plinth. A narrow highlight travels across the glass while the camera slowly pushes in. The background is nearly black with a warm amber edge light.",
        "A reconstructed prompt could be: “Luxury glass perfume bottle centered on a dark stone plinth in a minimal studio. A narrow warm highlight glides across the curved glass, revealing transparent edges and subtle reflections. Slow, steady camera push-in from a medium product shot to a closer detail. Deep charcoal background, controlled amber rim light, premium editorial product-film aesthetic. Keep the bottle upright and its proportions unchanged.”",
        "This is a new prompt based on the described visual evidence. It is not the original prompt and may produce a different result depending on the model, reference image and generation settings."
      ] },
      { h: "Use a prompt worksheet", p: [
        "Before writing the final prompt, fill in these fields: subject; main action; environment; framing and angle; camera movement; lighting; color palette; style; duration or action beats; audio if supported; details that must remain unchanged. Leave a field blank if the clip does not provide enough evidence.",
        "Turn the worksheet into a short paragraph or labeled shot description. Keep each shot focused on one primary action and one camera move. If the result is too broad, add a concrete visual detail. If it is unstable, remove secondary actions and test a simpler version.",
        "For a multi-shot video, create one worksheet per shot and add a separate continuity note for recurring characters, wardrobe, props and locations."
      ] },
      { h: "Frequently asked questions", p: [
        "Can I recover the exact prompt used to generate a video? Usually not from the rendered video alone. You can infer visible creative instructions, but the original prompt, model settings, references and editing history are not necessarily encoded in the exported clip.",
        "Can I use a screenshot instead of the whole video? A screenshot can help describe composition, subject and lighting, but it cannot show motion or timing. Use multiple representative frames or watch the full clip to understand movement.",
        "How do I reverse-engineer a multi-shot video? Split it at the edits, analyze each shot separately and write a continuity note for details that recur across shots.",
        "Is a reverse-engineered prompt guaranteed to recreate the same video? No. Generative systems are variable, and the original may have used reference assets, editing, model-specific settings or several generations."
      ] }
    ],
    sources: [
      { title: "OpenAI — Sora 2 Prompting Guide", url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide" },
      { title: "Runway Academy — Prompting Guide", url: "https://academy.runway.com/guides/prompting-guide" }
    ]
  },
  {
    slug: "sora-prompt-guide-examples",
    title: "Sora Prompt Guide: How to Write Better AI Video Prompts",
    description: "A practical Sora prompting guide covering shot structure, action beats, camera framing, lighting, reference images, dialogue and iteration.",
    date: "2026-11-30", readMinutes: 8, tool: "ai-video-prompt-generator",
    sections: [
      { h: "Start by thinking in shots, not keyword piles", p: [
        "A useful Sora prompt reads like a concise creative brief for one shot. Tell the model what the viewer should see, what changes during the clip and how the camera observes it. A long list of unrelated adjectives is less useful than a clear subject, action, framing and lighting plan.",
        "OpenAI's Sora prompting guide recommends describing the shot's framing, depth of field, action beats, lighting and palette. It also emphasizes iteration: a prompt is direction for a generative system, not a guarantee that every detail will be reproduced exactly."
      ] },
      { h: "Use a clear prompt structure", p: [
        "A practical structure is: scene and subject; action; camera and framing; lighting and palette; style; optional dialogue or sound. You do not need every section for every shot. Include only details that help the model understand the intended result.",
        "Example: “A small red rowboat drifts across a still alpine lake at sunrise. A single person in a dark wool coat lowers an oar into the water and makes one slow stroke. Wide establishing shot from water level, camera gently tracks beside the boat. Pale gold light on the mountain peaks, cool blue reflections, quiet naturalistic film look.”",
        "Notice that the action is simple and the camera movement has a clear relationship to the subject. If the camera should remain fixed, say so. If the subject should move, describe the direction and a visible endpoint."
      ] },
      { h: "Describe actions as short beats", p: [
        "Vague instructions such as “the person moves naturally” leave many possible interpretations. Break the action into visible beats: “She looks toward the window, takes two steps, then rests one hand on the sill.” This gives the model a sequence that can plausibly fit into a short clip.",
        "Avoid asking one shot to contain a complex chain of unrelated events. If the story needs a person to enter, pick up an object, cross a room, open a door and run outside, split it into separate shots. Generate the clips and edit them together."
      ] },
      { h: "Choose framing and camera movement deliberately", p: [
        "Framing determines what the viewer notices. Use a wide shot to establish geography, a medium shot to show a person performing an action, a close-up for expression or detail, and a macro shot for texture. State the camera angle when it changes the meaning of the shot.",
        "Choose one primary camera move: locked-off, slow push-in, pull-back, pan, tilt, tracking move or orbit. Add direction and speed if important. Combining a fast orbit, a zoom, a tilt and a handheld shake can create competing instructions.",
        "If the shot keeps drifting, simplify it. A static camera with one clear subject action is a useful baseline. Add camera movement only after the basic action is working."
      ] },
      { h: "Control the look with lighting and palette", p: [
        "Replace broad phrases such as cinematic lighting with observable details. Try “soft window light from camera left, warm practical lamp in the background, cool shadow fill.” For a product scene, describe the reflection shape and the material you want to reveal. For a night exterior, specify the visible sources such as street lamps, shop signs or passing headlights.",
        "Choose a small palette of color anchors and repeat them across related shots. Three or four colors are usually enough to communicate the look without making the prompt feel like a paint catalogue. Keep lighting logic consistent when clips will be edited together."
      ] },
      { h: "Use reference images when composition matters", p: [
        "A reference image can anchor a starting composition, character design, wardrobe, set dressing or overall aesthetic. When using image-to-video, the source image already provides much of the visual information; the text prompt can focus on motion, camera behavior and changes over time.",
        "Choose a clean reference image that matches the intended framing and aspect ratio. Blurry details, distorted hands or unclear silhouettes may carry into the generated result. If the platform offers reusable character or reference features, read its current documentation for supported formats and limits.",
        "Do not assume the same text prompt alone will recreate an identical person or object in every generation. Reuse references where supported and inspect the output for continuity."
      ] },
      { h: "Write dialogue and sound only when needed", p: [
        "If a character speaks, keep the line short enough to fit the clip. Identify the speaker consistently and separate spoken dialogue from visual instructions so it is clear what should be seen and what should be heard.",
        "For a silent shot, you can still describe relevant ambient sound if the selected workflow supports audio, such as distant traffic, rain on a window or the soft hum of a refrigerator. Do not add dialogue, music and several sound effects simply because there is room in the prompt."
      ] },
      { h: "Three adaptable Sora prompt examples", p: [
        "Example 1 — Character moment: “Medium close-up of an older ceramic artist in a blue linen apron, standing at a sunlit workbench. She turns a small clay bowl slowly in her hands and studies its rim. Locked camera at eye level, shallow depth of field, soft north-window light, muted terracotta and cream palette, quiet documentary style.”",
        "Example 2 — Landscape movement: “Wide aerial view over a rugged coastline at dawn. Low clouds move slowly across the cliffs while white surf breaks against dark rocks below. The camera glides forward at a steady pace, slight downward angle, cool slate-blue sea with a narrow band of warm sunrise light.”",
        "Example 3 — Product detail: “A brushed-steel wristwatch rests on a matte charcoal surface. A narrow strip light travels slowly across the metal bracelet, revealing its fine grain. Macro close-up, locked camera, controlled reflections, deep neutral background. Keep the watch face, hands and bracelet geometry unchanged.”",
        "These are original practice examples. Adjust clip length, aspect ratio, reference inputs and other generation settings in the current Sora interface or API rather than assuming prose can set every technical parameter."
      ] },
      { h: "Improve results with controlled iteration", p: [
        "Generate a baseline, identify the biggest mismatch and change one thing. If the action is wrong, simplify the action. If the composition is wrong, clarify framing or use a reference image. If the mood is wrong, adjust the lighting and palette. Changing several categories at once makes it harder to learn what worked.",
        "When a result is close, describe only the change you need. Avoid rewriting every successful detail. If a shot repeatedly fails, remove secondary movement, reduce background complexity or divide the scene into shorter shots.",
        "Keep notes on the prompt, available model version, settings, reference assets and result. Model capabilities and interface options change, so treat any example prompt as a starting point rather than a permanent recipe."
      ] },
      { h: "Frequently asked questions", p: [
        "Does a longer Sora prompt produce a better video? Not necessarily. Specificity helps when it clarifies visible details, but unnecessary instructions can compete. Use enough detail to communicate the shot and leave unimportant choices open.",
        "Can I control video duration and aspect ratio in the prompt? Technical output settings may be controlled by interface options or API parameters rather than prompt prose. Set them in the product controls available to your account.",
        "How do I keep a character consistent in Sora? Use supported character or reference features where available, repeat a concise identity description and review the generated clips. Consistency is improved by references but is not guaranteed.",
        "Should I use one prompt for a whole short film? Usually, plan the film as individual shots. Give each shot one main action and camera setup, then assemble the selected clips in an editor."
      ] }
    ],
    sources: [
      { title: "OpenAI — Sora 2 Prompting Guide", url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide" },
      { title: "OpenAI — Sora", url: "https://openai.com/sora/" }
    ]
  },
  {
    slug: "ai-animation-ideas-and-prompts",
    title: "30 AI Animation Ideas with Prompts for 2D, 3D and Stop Motion",
    description: "Explore 30 original AI animation concepts with adaptable prompts for character animation, product loops, short stories, motion graphics and visual experiments.",
    date: "2026-11-30", readMinutes: 9, tool: "ai-animation-prompt-generator",
    sections: [
      { h: "How to turn an animation idea into a usable prompt", p: [
        "A strong animation prompt identifies the subject, the action, the animation technique and the visual setting. Add a camera instruction only when it improves the shot. Keep the movement simple enough to read clearly in a short clip.",
        "For recurring characters, define a small set of visual traits and reuse them. For image-to-video, the source image already establishes the subject and composition, so focus the prompt on the motion you want. The examples below are starting points; change the character, palette and setting to fit your own project."
      ] },
      { h: "Character and story animation ideas", p: [
        "1. Tiny lighthouse keeper — “A tiny lighthouse keeper in a yellow raincoat climbs a spiral staircase and lights the lantern. Stylized 3D animation, soft fog outside the round windows, slow upward camera move.”",
        "2. Robot learning to dance — “A small patched tin robot tries three simple dance steps, pauses, then raises both arms in delight. Stop-motion clay and metal textures, locked medium shot, warm workshop lighting.”",
        "3. Paper fox in the forest — “A layered red paper fox trots between oversized folded leaves as paper fireflies drift around it. Handmade paper-cut animation, visible paper fibers, gentle side-tracking camera.”",
        "4. Moon delivery cyclist — “A miniature bicycle courier pedals across a crescent-shaped moon bridge, leaving a trail of glowing dust. Whimsical 2D animation, deep indigo sky, steady wide tracking shot.”",
        "5. Sleepy cloud creature — “A soft blue cloud creature yawns, stretches and releases three tiny rain droplets that become flowers. Rounded 3D cartoon animation, pastel palette, static camera.”",
        "6. Clockwork gardener — “A brass mechanical gardener winds a tiny watering can and tends a row of mechanical flowers. Detailed stop-motion aesthetic, macro close-up, warm directional light.”",
        "7. Underwater library — “A young diver opens a glowing book inside an underwater library while small fish swim between the shelves. Dreamlike 2D animation, slow camera drift, teal and gold palette.”",
        "8. Little dragon's first flight — “A small green dragon runs across a grassy hill, spreads its wings and makes one short, wobbly flight before landing. Stylized 3D animation, wide shot, late afternoon light.”",
        "9. City made of cardboard — “A cardboard tram moves through a miniature city as paper windows light up one by one. Stop-motion craft aesthetic, fixed camera, warm evening palette.”",
        "10. Astronaut's greenhouse — “An astronaut gently waters a single tomato plant inside a glass greenhouse on Mars. Painterly 2D animation, red planet visible outside, slow push-in.”"
      ] },
      { h: "Product, brand and motion-design ideas", p: [
        "11. Perfume flower reveal — “A glass perfume bottle stands on a pale stone pedestal as translucent petals unfold around it. Premium 3D product animation, controlled reflections, slow quarter-orbit.”",
        "12. Sneaker material study — “A single sneaker rotates slowly while fabric, stitching and rubber textures catch a soft studio strip light. Clean 3D product animation, neutral background, steady camera.”",
        "13. Coffee bean transformation — “Roasted coffee beans rise from a dark surface and arrange themselves into the silhouette of a steaming cup. Minimal motion graphics, rich brown palette, locked camera.”",
        "14. Skincare droplet loop — “A clear water droplet rolls across a frosted glass skincare bottle and leaves a clean reflective trail. Macro 3D animation, soft diffused light, subtle camera push-in.”",
        "15. Modular furniture assembly — “Three wooden furniture components slide together and form a compact side table in one smooth sequence. Minimal 3D explainer animation, orthographic camera, neutral studio.”",
        "16. Headphone sound waves — “A pair of wireless headphones floats in a dark studio as thin luminous rings expand outward in time with an implied beat. Clean motion graphics, controlled glow, slow orbit.”",
        "17. Watch mechanism — “A transparent watch case reveals gears turning in a precise sequence as the second hand begins to move. Technical 3D animation, macro lens, crisp metallic highlights.”",
        "18. Eco package bloom — “A recycled paper package opens and a small green plant grows from its center. Minimal stop-motion-inspired product animation, soft daylight, centered composition.”",
        "19. Juice splash freeze — “A glass bottle of orange juice stands still as a single clean arc of juice rises behind it and settles into a splash. High-speed-inspired 3D product animation, bright studio lighting.”",
        "20. Logo made from particles — “A stream of small geometric particles travels across a dark background and gathers into an abstract circular emblem. Elegant motion graphics, smooth easing, centered camera.”"
      ] },
      { h: "Fantasy, environment and experimental ideas", p: [
        "21. Floating island garden — “A small garden island drifts above a sea of clouds as waterfalls fall into the mist below. Painterly 3D animation, wide establishing shot, slow aerial glide.”",
        "22. Neon koi pond — “Two luminous koi fish circle beneath a dark reflective pond surface while soft neon ripples spread outward. Stylized 2D animation, indigo and coral palette, overhead camera.”",
        "23. Crystal cave awakening — “Tiny crystals illuminate one after another as a glowing moth flies through a quiet cave. Atmospheric 3D animation, slow forward camera movement, cool blue light.”",
        "24. Desert made of glass — “A lone traveler walks across translucent glass dunes as the sun creates shifting prismatic reflections. Surreal animation, wide shot, restrained slow tracking movement.”",
        "25. Origami city unfolding — “A folded paper skyline opens building by building from a flat sheet into a miniature city. Paper engineering animation, top-down camera, soft neutral background.”",
        "26. Seasonal tree loop — “A single stylized tree changes from spring blossom to summer green, autumn orange and winter snow while the camera remains fixed. Clean 2D animation, smooth seasonal transitions.”",
        "27. Bioluminescent jellyfish — “A group of translucent jellyfish pulse gently as they drift through a deep ocean canyon. Soft 3D animation, slow upward camera drift, cyan and violet glow.”",
        "28. Miniature train through a book — “A tiny train emerges from an open storybook and travels across illustrated paper mountains. Whimsical stop-motion look, side-tracking camera, warm desk-lamp light.”",
        "29. Mechanical butterfly — “A small brass butterfly opens its wings, lifts from a wooden table and hovers briefly above a blueprint. Detailed 3D animation, macro shot, soft workshop light.”",
        "30. City waking up — “A quiet miniature city gradually lights its windows as a paper sun rises behind the rooftops. Isometric motion graphics, locked camera, pastel dawn palette.”"
      ] },
      { h: "How to adapt the ideas for different video workflows", p: [
        "For text-to-video, keep the full scene description: subject, action, setting, animation technique, camera and lighting. For image-to-video, start with a finished character or scene image and rewrite the prompt around motion: what moves, in which direction, at what speed and what remains still.",
        "For a looping animation, make the first and last pose compatible. Use a repeatable action such as a gentle rotation, pulsing light, drifting particles or a character breathing. Check the seam in an editor; a prompt cannot guarantee a mathematically seamless loop.",
        "For product animation, prioritize the real product's silhouette, number of components, material and label placement. AI-generated lettering and logos can be unreliable, so add approved brand artwork in post-production when accuracy matters."
      ] },
      { h: "A simple animation prompt checklist", p: [
        "Before generating, ask: Is there one main subject? Is the action visible and achievable? Have I named the animation technique? Does the camera move support the action? Are the lighting and colors clear? If this is a recurring character, have I reused the same identity description or reference?",
        "Start with a simple version, review the motion and add complexity only where needed. If the model changes the character or scene, reduce the action, use a stronger reference image or keep the camera fixed."
      ] },
      { h: "Frequently asked questions", p: [
        "What should an AI animation prompt include? Usually the subject, one action, animation technique, environment and optional camera or lighting direction. Add only details that help the intended result.",
        "Can I use these prompts for anime, 2D and 3D animation? They are adaptable starting points. Change the style description and adjust the action to suit the visual technique you want.",
        "How do I keep an animated character consistent? Reuse a concise character description, use reference images or character features where supported, and avoid changing wardrobe or proportions between prompts.",
        "What makes a good animation loop? A small repeatable movement and compatible start and end poses. Review the final seam and adjust it in an editor if necessary."
      ] }
    ],
    sources: [
      { title: "OpenAI — Sora 2 Prompting Guide", url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide" },
      { title: "Runway Academy — Prompting Guide", url: "https://academy.runway.com/guides/prompting-guide" }
    ]
  },
  {
    slug: "photo-to-video-ai-prompts-examples",
    title: "Photo-to-Video AI Prompts: 15 Examples for Turning Images into Motion",
    description: "Learn how to animate portraits, products, landscapes and illustrations with photo-to-video prompts that focus on motion, camera movement and subject preservation.",
    date: "2026-11-30", readMinutes: 8, tool: "image-to-video-prompt-generator",
    sections: [
      { h: "What makes a good photo-to-video prompt?", p: [
        "In image-to-video generation, the uploaded image already contains the subject, composition, lighting and visual style. Your prompt should usually explain what changes over time: the subject's movement, environmental motion, camera movement, direction and speed.",
        "Runway's image-to-video guidance recommends focusing on motion rather than restating everything visible in the source image. Google Cloud's video prompting guidance similarly advises using a clear, high-quality source image and prompting for motion. This is a useful starting principle across image-animation workflows, although controls vary by platform.",
        "Before writing, decide what should move and what must remain stable. A portrait might need a blink and a small head turn while the background stays fixed. A landscape might need drifting clouds and moving water with no change to the horizon."
      ] },
      { h: "Prepare the source photo first", p: [
        "Choose a sharp image with a clear subject and a composition that leaves room for the intended movement. Blurry faces, distorted hands, clipped objects and confusing backgrounds can become more noticeable after animation. If a product label or logo must remain exact, consider adding approved artwork in post-production rather than relying on generated lettering.",
        "Think about the direction of motion before uploading. A person facing left may have more room to turn toward the center than toward the edge of the frame. A vehicle needs enough visual space in front of it to move naturally. A landscape can support environmental movement without moving the camera at all.",
        "Use the target aspect ratio and platform settings available in your chosen tool. Avoid assuming that a prompt can change the source image's dimensions or override technical generation settings."
      ] },
      { h: "15 photo-to-video prompt examples", p: [
        "1. Portrait — “The subject blinks naturally, then gives a subtle relaxed smile. A few loose strands of hair move gently in a light breeze. Locked camera, preserve facial features and original framing.”",
        "2. Fashion portrait — “The model shifts her weight slightly and turns her gaze toward the window. The fabric of the coat moves softly. Very slow camera push-in; preserve the outfit, face and background.”",
        "3. Family photograph — “The people make small natural movements and exchange a gentle smile. Keep their faces and clothing recognizable. Static camera, subtle motion only.”",
        "4. Pet portrait — “The dog turns its head toward a sound, blinks and gives one small tail wag. Keep the markings and proportions unchanged. Locked medium shot.”",
        "5. Product bottle — “A narrow studio highlight moves slowly across the glass bottle while it remains upright and centered. Controlled reflections, static camera, preserve the label position and bottle shape.”",
        "6. Wristwatch — “The second hand moves smoothly while a soft strip reflection travels across the metal bracelet. Macro close-up, no change to the dial layout or watch geometry.”",
        "7. Food photograph — “Thin steam rises gently from the hot dish while a small herb leaf shifts in the warm air. Static camera, preserve the plate and food arrangement.”",
        "8. Ocean landscape — “Small waves roll toward the shore and sunlight flickers across the water. The distant horizon and coastline remain fixed. Slow, steady camera drift.”",
        "9. Mountain landscape — “Clouds move gradually behind the mountain ridge while a few grasses sway in the foreground. Locked wide shot, preserve the mountain silhouette.”",
        "10. City street — “A few cars pass through the distant intersection and pedestrians walk naturally along the pavement. Keep the buildings and camera position stable.”",
        "11. Illustration — “The illustrated character raises one hand in a gentle wave while two small background leaves drift downward. Preserve the original drawing style, line weight and color palette.”",
        "12. Anime scene — “The character's hair and coat move softly in the breeze as the character looks toward the distant skyline. Gentle side-to-side camera drift; preserve the original character design.”",
        "13. Interior photograph — “Sunlight shifts softly across the floor while sheer curtains move slightly near the open window. Static camera, preserve furniture placement and room geometry.”",
        "14. Travel photograph — “A small boat moves slowly across the lake while the water ripples around it. The mountains remain still in the background. Wide locked shot.”",
        "15. Architecture photograph — “Warm interior lights gradually turn on in several windows while a few tree branches move in the breeze. Keep the building structure and perspective unchanged.”"
      ] },
      { h: "How to control motion without losing the original image", p: [
        "Start with one motion target. If the subject moves, keep the camera still. If the camera moves, keep the subject action simple. If the environment moves, avoid adding a large character action at the same time. This makes it easier to identify the source of unwanted changes.",
        "Use restrained timing words such as slowly, gently, briefly or steadily when they describe the intended motion. Add direction when it matters: left to right, toward the camera, away from the camera or upward through the frame. Avoid stacking several incompatible directions.",
        "If the model changes the face, product or background, reduce motion intensity, shorten the action, simplify the prompt or choose a cleaner source image. Where supported, use motion controls, reference settings or region controls provided by the platform."
      ] },
      { h: "Photo-to-video versus text-to-video", p: [
        "Use photo-to-video when the source image's design, composition or subject matters. It is useful for portraits, product photography, concept art, real estate images and branded visuals. The image provides the starting visual information, while the prompt directs movement.",
        "Use text-to-video when you want the model to invent the scene from a written description or when you do not have a suitable starting image. It gives more freedom but less direct control over the exact initial composition.",
        "Some projects benefit from both: create or select an approved still image, animate it with a focused motion prompt, then edit the generated clip with other shots."
      ] },
      { h: "Common mistakes to avoid", p: [
        "Repeating the whole image description can be unnecessary when the model already sees the image. Focus on motion unless you need to introduce a new object or make a deliberate scene change.",
        "Asking everything to move can create visual instability. Choose the most important moving element and keep the rest still. Avoid combining a fast orbit, a zoom, a head turn and a busy background in one short clip.",
        "Using a low-quality reference can amplify defects. Check the image before generation and use a sharper source when possible. For exact logos, text and product details, inspect the output carefully."
      ] },
      { h: "Frequently asked questions", p: [
        "Should I describe the photo again in an image-to-video prompt? Usually only if you need to clarify a detail or introduce a new element. The image already provides the visual starting point, so focus on motion and camera behavior.",
        "How do I animate a photo without changing the face? Use a clear source portrait, request subtle movement, keep the camera still and use identity or reference controls where the platform offers them. No prompt can guarantee perfect preservation.",
        "Can I turn a product photo into an advertisement? Yes, you can animate lighting, reflections, camera movement or a simple environmental effect. Check product geometry and labels carefully before using the result commercially.",
        "What is the best motion for a still landscape? Small environmental movements such as clouds, water, leaves or mist are often a good starting point. Keep the horizon and major structures stable if the composition should remain recognizable."
      ] }
    ],
    sources: [
      { title: "Runway — Image to Video Prompting Guide", url: "https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide" },
      { title: "Google Cloud — Best practices for generating videos", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/best-practice" },
      { title: "Runway — Image to Video Guide", url: "https://runway.com/resources/image-to-video-guide" }
    ]
  },
];

posts.push(...(automatedPosts as Post[]));

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
