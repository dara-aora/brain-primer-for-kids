# Organ Lab

An interactive 3D brain atlas that changes over time. Pick an influence — Alzheimer's disease, chronic drinking, aerobic exercise, sleep loss, mindfulness, childhood poverty — and scrub a timeline to watch the cortex atrophy or thicken, sulci widen, ventricles enlarge, and inflammation rise, region by region.

## iPad / Apple Pencil dissection

Tap **Pencil cut** to enter dissection mode. Draw one continuous scalpel line across the brain with Apple Pencil to set the cutting angle; drag again to change it. The viewer removes the side nearest you, exposing a coherent internal core: white matter, corpus callosum, paired thalami, hippocampi, and lateral ventricles. The **Cut depth** slider moves the live section through the specimen. One-finger drawing is supported as a fallback. The canvas disables browser touch gestures while cutting, so a Pencil stroke is reserved for the section plane rather than page scrolling.

This is an educational visualization, not a diagnostic or surgical planning tool.

Every effect is described in data, not code. Adding a new influence means adding one object to an array.

## Run locally

The page fetches a `.glb`, so it needs a server — opening `index.html` directly with `file://` will fail.

```bash
cd organ-lab
python3 -m http.server 4173
# then open http://localhost:4173
```

## Publish

Any static host works. For GitHub Pages, the included workflow deploys on every push to `main`:

1. Push this folder to a new repo.
2. Settings → Pages → **Source: GitHub Actions**.
3. The site appears at `https://<user>.github.io/<repo>/`.

Netlify, Vercel and Cloudflare Pages all work with no configuration — drag the folder in.

## What's in the scene

- **Timeline** — scrub or play a scenario across its span (1 to 18 years, depending on the influence). Rate curves differ: accelerating for Alzheimer's, linear for alcohol, plateauing for exercise.
- **Cross-section** — a mid-sagittal cut that rotates with the model, revealing the hippocampi and lateral ventricles.
- **Pencil cut** — iPad-ready free-angle slicing. A Pencil (or touch) stroke controls the cutting plane and the depth control moves it through the anatomy.
- **Compare with baseline** — split screen, year 0 on the left against the current year on the right.
- **Inner voice** — first-person thought fragments for each stage, typeset to match the cognitive state: blurred for fog, words dropped for word-finding failure, looping for disorientation.
- **Region labels** — pinned to the model, tracking rotation, showing live change per region.
- **Hover** — highlights a region and explains what it does and how far it has changed.
- **Record video** — captures a full playthrough as `.webm`. For a GIF: `ffmpeg -i out.webm -vf "fps=15,scale=800:-1" out.gif`.

## Adding an influence

Append to `SCENARIOS` in `index.html`:

```js
{ id:'bilingual', name:'Learning a second language', sub:'Daily study from adulthood', years:3,
  evidence:'moderate', curve:'decel',
  regions:{ temporal:{gain:.4}, frontal:{gain:.3}, parietal:{gain:.2} },
  facts:[['Pattern','Left inferior parietal and temporal grey matter density'], /* … */],
  notes:[[0,'Baseline','Monolingual starting point.','clear',["Just the one language."]],
         [1,'Year 3','Denser grey matter in language regions.','clear',["Dreamt in the other language."]]] }
```

Regions are `frontal`, `parietal`, `temporal`, `occipital`, `cerebellum`, `brainstem`, `hippocampus`, `ventricles`. Each takes `loss`, `gain` and `inflam` in the range 0–1, representing the state at the end of the span. Every vertex carries blended weights across regions, so effects grade smoothly instead of stopping at a border.

`notes` entries are `[at, title, description, thoughtMode, [fragments]]` where `thoughtMode` is one of `clear`, `fog`, `fragment`, `loop`, `racing`, `dull`.

## Accuracy and its limits

The scenarios illustrate population-average findings from published research — ADNI and other longitudinal MRI cohorts for Alzheimer's, UK Biobank for alcohol and exercise, randomised trials for aerobic activity. Each carries an evidence badge, because the support behind them is not equal: the atrophy pattern in Alzheimer's is well established, while structural claims about mindfulness rest on small studies with mixed replication.

Some deliberate caveats:

- Region boundaries are approximated from vertex position on a single mesh, not a cortical parcellation atlas. They are illustrative rather than anatomically exact.
- Percentages shown in labels are scaled from scenario intensities. They are plausible orders of magnitude, not measurements from a named study.
- Thought fragments are written to reflect typical symptom progression. They are not quotations from patients.
- Nothing here predicts an individual outcome.

## Asset licensing — read before publishing

The brain model in `assets/` came from the [Anatomy Atelier](https://github.com/thebuggeddev/anatomy) project, where it was generated with TripoAI. **That repository has no license file**, so redistribution terms are unclear.

Fine for local experimentation. Before putting this on a public URL under your own name, replace the asset:

- Generate your own through TripoAI or a similar image-to-3D service and drop it in as `assets/brain.glb` with its textures, or
- Use an openly licensed anatomical mesh (BodyParts3D, Z-Anatomy) and re-bake the maps.

The code in `index.html` is yours to do as you like with.
