"""Generate the personal site's pages from the existing page shell.

Four tabs: Home, Research, Writing, About. /work/ stays as the "More" page behind Home.
Usage: python3 gen_pages.py <site-root>
"""
import hashlib
import html
import re
import sys
from pathlib import Path

root = Path(sys.argv[1])
GH = "https://github.com/stevenybuilder"

xp = [
    dict(org="Stanford University", date="Oct 2026 – Present", loc="Stanford, CA",
         role="Section Leader & Teaching Assistant, Probability for AI",
         tag="selected from 2,700+ applicants",
         short="Teaching the probability and statistics behind modern AI. Supervised by <u>Chris Piech</u>.",
         bullets=["Selected from 2,700+ applicants for the teaching team of Stanford’s first open offering of Probability for AI. Supervised by <u>Chris Piech</u>.",
                  "Teach probability, statistics and the math behind Transformer models to a section of 15 in weekly live sessions."],
         links=[("Stanford Daily", "https://stanforddaily.com/2026/09/28/creators-of-code-in-place-champion-human-connection-in-two-new-courses/")]),
    dict(org="Experian", date="Oct 2021 – Oct 2026", loc="New York, NY",
         role="Technical Product Manager, AI & Data Products",
         tag="1st of 91 teams, Global AI Hackathon",
         short="Built the winning agentic financial autopilot on data from 8.4M consumers, and led the engineering behind Experian’s launch inside Google Gemini.",
         bullets=["Engineered the 1st-place entry of 91 teams in Experian’s Global AI Hackathon: XGBoost models on connected-bank and credit data for an 8.4M-consumer segment, served through a memory-augmented LLM agent. Presented to the Global CEO and C-suite.",
                  "Led 3 engineering teams building the MCP servers for Experian’s Google Gemini integration, the first personal finance app in Gemini; built the prototypes that secured the partnership.",
                  "Designed and built the evaluation harness for Experian’s first AI dispute assistant (7M+ consumers): golden datasets, automated regression tests, and open-source vision LLM (Gemma) OCR intake.",
                  "Developed a Python LLM agent that triages data-breach reports end to end, cutting response time from about 5 days to hours; adopted by executives across business units.",
                  "Re-architected the API layer of a 100K-user financial product, eliminating 99% of customer-visible errors (Experian Excellence Award)."],
         links=[("Experian in Google Gemini", "https://www.experianplc.com/newsroom/press-releases/2026/experian-becomes-first-personal-finance-app-integrated-with-goog"),
                ("VentureBeat", "https://venturebeat.com/business/experian-becomes-first-personal-finance-app-integrated-with-google-gemini")]),
    dict(org="Databricks", date="Apr 2026 – Oct 2026", loc="New York, NY",
         role="Product Advisory Board Member", tag="",
         short="Led discussions with top industry partners in New York.",
         bullets=["Led discussions with top industry partners in New York."],
         links=[("Databricks", "https://www.databricks.com/")]),
    dict(org="World Mechanics", date="Sep 2026", loc="",
         role="V-JEPA 2 research, commissioned by Sonia Joseph", tag="Mila PhD, Meta FAIR Research Scientist",
         short="Reproduced Meta FAIR’s Interpreting Physics in Video World Models paper on V-JEPA 2 in ~35 hours, then extended it from reading physical variables to steering them.",
         bullets=["Reproduced Meta FAIR’s Interpreting Physics in Video World Models paper on V-JEPA 2 in ~35 hours and extended it from reading physical variables to steering them, scoring each edit by whether the model’s own predictor changes its forecast.",
                  "Showed that motion direction is decodable from every patch early in the encoder but edits there are undone before the predictor uses them; only late edits, or mid-layer edits on the moving object’s own tokens, change the forecast (best late edit: 11.3° from target vs. 92.1° unedited)."],
         links=[("Meta FAIR paper", "https://arxiv.org/abs/2602.07050"), ("Code", GH + "/jepa_physics")]),
    dict(org="Anthropic", date="Jul 2026", loc="",
         role="Claude for Life Sciences Hackathon", tag="selected from 6,000+ applicants",
         short="Alzheimer’s signal in MRI from a brain foundation model pretrained on 1.5M+ scans. Built with MD and PhD students and Gladstone Institutes.",
         bullets=["Built a pipeline on Neuro-JEPA, a self-supervised 3D vision transformer pretrained on 1.5M+ brain scans, training probes on its frozen embeddings to find Alzheimer’s signal across 1,787 MRIs. Worked alongside MD and PhD students and Gladstone Institutes.",
                  "Found the embeddings read the scanner as easily as the disease (field strength at AUC 0.99); restricted to 3T scans and added site-disjoint evaluation across 61 sites and label-blind ComBat harmonization."],
         links=[("Anthropic", "https://www.anthropic.com/news/claude-for-life-sciences"), ("Code", GH + "/NeuroAD")]),
    dict(org="UC Irvine Center for the Neurobiology of Learning and Memory", date="Jun 2017 – Mar 2020",
         loc="Irvine, CA", role="Student Researcher, Stark Lab", tag="",
         short="GPU-parallelized deep learning and computer vision pipelines in CUDA over terabytes of fMRI scans. Mentored by <u>Craig Stark</u>, whose PhD advisor James McClelland led the PDP group with David Rumelhart, co-author of the backpropagation paper with Geoffrey Hinton.",
         bullets=["Built deep learning and computer vision pipelines in Python and CUDA, GPU-parallelized for high-performance computing, extracting denoised, low-dimensional neural representations from terabytes of fMRI scans.",
                  "Modeled hippocampal activations during spatial navigation with latent factor models and Bayesian statistics to infer neural dynamics from noisy, temporally lagged BOLD signals.",
                  "Mentored by <u>Craig Stark</u>, whose PhD advisor James McClelland led the PDP group with David Rumelhart, co-author of the backpropagation paper with Geoffrey Hinton.",
                  "Led and trained a research team of 5 undergraduate and visiting master’s students."],
         links=[("Lab Page", "https://faculty.sites.uci.edu/starklab/"),
                ("Brain Research (2026)", "https://doi.org/10.1016/j.brainres.2026.150637"),
                ("Backpropagation (Rumelhart, Hinton & Williams)", "https://www.nature.com/articles/323533a0"),
                ("Vsauce: Your Brain on Tech", "https://youtu.be/1RHsAUyFCAM")]),
    dict(org="U.S. Department of Commerce", date="Jun 2019 – Aug 2019", loc="Alexandria, VA",
         role="Office of the Chief Economist Intern", tag="USPTO",
         short="Co-authored an economics report with four staff economists, commissioned by and delivered to the U.S. Congress, with detailed recommendations and data analyses on tech policy and innovation.",
         bullets=["Co-authored an economics report with four staff economists, commissioned by and delivered to the U.S. Congress, providing detailed recommendations and data analyses on tech policy and innovation.",
                  "Cross-agency work: the report was prepared by the USPTO in consultation with the Small Business Administration."],
         links=[("Report to Congress", "https://www.uspto.gov/sites/default/files/documents/USPTOSuccessAct.pdf")]),
]
edu = [
    ("University of California, San Diego and Los Angeles", "Computer Science and Mathematics · GPA 4.0"),
    ("University of California, Irvine", "Phi Beta Kappa, elected as a junior (top 1%) · Graduate statistics, data science and Python courses with PhD students"),
]
papers = [
    dict(title="MemJEPA: Learning What a Latent World-Model Planner Must Remember", date="Nov 2026",
         conf="CoRL 2026", venue="Workshop on Memory for Robot Foundation Models",
         links=[("CoRL", "https://corl2026-memory.github.io/papers.html")]),
    dict(title="Second-Read Divergence: Context Reuse in JEPA-WM", date="Dec 2026",
         conf="NeurIPS 2026", venue="Workshop on Long-Context Foundation Models",
         links=[("NeurIPS", "https://neurips.cc/virtual/2026/workshop/137572")]),
]
awards = [
    dict(org="Intuit AI/ML Hackathon", date="Jun 2026", role="2nd place", tag="NY Tech Week",
         short="Second place in a competition scored solely on model performance, against PhD students and ML researchers.",
         links=[]),
    dict(org="Google DeepMind Hackathon", date="Mar 2026", role="Best Use of DigitalOcean", tag="San Francisco",
         short="Multimodal meeting agent on Gemini that sees, hears and acts, with four specialist agents and cross-meeting memory.",
         links=[("Code", GH + "/ai-meeting-autopilot")]),
    dict(org="Experian Global AI Hackathon", date="Nov 2025", role="1st place of 91 teams", tag="",
         short="Agentic financial autopilot presented to the Global CEO and C-suite.", links=[]),
    dict(org="Phi Beta Kappa", date="UC Irvine", role="Elected as a junior", tag="awarded to 1% of juniors",
         short="", links=[]),
]
posts = [("Changing a robot’s mind", "September 5, 2026", "/pick-it-up/")]


THREADS = [("wm", "world models"), ("rob", "robotics"), ("cv", "computer vision"), ("ml", "machine learning"),
           ("llm", "LLM agents"), ("neuro", "neuroscience"), ("stat", "statistics")]
# (board, column label, row name, {topic: 2 = core of the work, 1 = used})
MAP = [
    ("Experience", "Stanford", "Stanford University", {"stat": 2, "ml": 1}),
    ("Experience", "Experian", "Experian", {"llm": 2, "ml": 2, "stat": 1}),
    ("Experience", "Databricks", "Databricks", {"ml": 1}),
    ("Experience", "World Mechanics", "World Mechanics", {"wm": 2, "cv": 2, "ml": 1}),
    ("Experience", "Anthropic", "Anthropic", {"cv": 2, "neuro": 2, "ml": 1, "stat": 1}),
    ("Experience", "UC Irvine", "UC Irvine Center for the Neurobiology of Learning and Memory",
     {"neuro": 2, "cv": 2, "stat": 2, "ml": 1}),
    ("Experience", "Commerce", "U.S. Department of Commerce", {"stat": 2}),
    ("Research", "CoRL", "CoRL 2026", {"wm": 2, "rob": 2, "ml": 1}),
    ("Research", "NeurIPS", "NeurIPS 2026", {"wm": 2, "ml": 1}),
    ("Awards", "Intuit", "Intuit AI/ML Hackathon", {"ml": 2, "stat": 1}),
    ("Awards", "DeepMind", "Google DeepMind Hackathon", {"llm": 2}),
    ("Awards", "Experian AI", "Experian Global AI Hackathon", {"llm": 2, "ml": 1}),
    ("Writing", "pi0.5", "Changing a robot’s mind", {"rob": 2, "llm": 1, "ml": 1}),
]
TOPICS = {name: " ".join(k for k, _ in THREADS if k in lv) for _, _, name, lv in MAP}


def slug(name):
    return "r-" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def row_open(name):
    t = TOPICS.get(name, "")
    return f'<div class="xp-row" id="{slug(name)}" data-t="{t}">' if t else '<div class="xp-row">'


def link_row(links):
    if not links:
        return ""
    return '<p class="xp-links">' + "".join(
        f'<a href="{u}" target="_blank" rel="noopener">{t} ↗</a>' for t, u in links) + "</p>"


def role_line(x):
    tag = f'<span class="xp-tag"> · {x["tag"]}</span>' if x["tag"] else ""
    return f'<p class="xp-role">{x["role"]}{tag}</p>'


def xp_home(x):
    desc = f'<p class="xp-desc">{x["short"]}</p>' if x["short"] else ""
    return (f'{row_open(x["org"])}<div class="xp-top"><span class="xp-org">{x["org"]}</span>'
            f'<span class="xp-date">{x["date"]}</span></div>{role_line(x)}{desc}{link_row(x["links"])}</div>')


def xp_work(x):
    bullets = "".join(f"<li>{b}</li>" for b in x["bullets"])
    return (f'<div class="xp-row"><div class="xp-top"><span class="xp-org">{x["org"]}</span>'
            f'<span class="xp-date">{x["date"]}</span></div><div class="xp-top">{role_line(x)}'
            f'<span class="xp-date">{x["loc"]}</span></div><ul class="xp-bullets">{bullets}</ul>'
            f'{link_row(x["links"])}</div>')


def paper_row(p):
    return (f'{row_open(p["conf"])}<div class="xp-top"><span class="xp-org">{p["conf"]}</span>'
            f'<span class="xp-date">{p["date"]}</span></div><p class="xp-role">{p["title"]}</p>'
            f'<p class="xp-desc">{p["venue"]} · <u>Steven Yang</u></p>{link_row(p["links"])}</div>')


def post_row(p):
    return f'<a class="xp-row post-row" id="{slug(p[0])}" data-t="{TOPICS.get(p[0], "")}" href="{p[2]}"><span>{p[0]}</span><span class="xp-date">{p[1]}</span></a>'


def room(n, title, body):
    return f'<section class="room"><p class="eyebrow">{n}</p><h2>{title}</h2>{body}</section>'


def lst(rows):
    return '<div class="xp-list">' + "".join(rows) + "</div>"


def plain(t):
    return html.escape(re.sub(r"<[^>]+>", "", t), quote=True)


INFO = {x["org"]: (x["org"], f'{x["date"]} · {x["role"]}', x["short"]) for x in xp + awards}
INFO.update({p["conf"]: (p["conf"], f'{p["date"]} · {p["venue"]}', p["title"]) for p in papers})
INFO.update({p[0]: (p[0], p[1], "Does pi0.5, a vision-language-action robot policy, have an editable instruction-following circuit? "
                    "Research report and code.") for p in posts})
SWIMMER = ('<span class="swimmer" aria-hidden="true"><svg viewBox="0 0 32 32" width="28" height="28">'
           '<rect x="13" y="4" width="6" height="5" rx="1.5" fill="#303632"/>'
           '<rect x="5" y="8" width="22" height="14" rx="5" fill="#303632"/>'
           '<rect x="9" y="12.5" width="14" height="5" rx="2.5" fill="#fff"/>'
           '<circle class="eye" cx="19.5" cy="15" r="1.7" fill="#24796c"/>'
           '<g class="wheel"><circle cx="9.5" cy="26" r="4" fill="#fff" stroke="#303632" stroke-width="2"/>'
           '<path d="M9.5 23v6" stroke="#303632" stroke-width="1.4"/></g>'
           '<g class="wheel"><circle cx="22.5" cy="26" r="4" fill="#fff" stroke="#303632" stroke-width="2"/>'
           '<path d="M22.5 23v6" stroke="#303632" stroke-width="1.4"/></g></svg></span>')


def map_cols():
    cols, prev = [], None
    for m in MAP:
        if prev and m[0] != prev:
            cols.append(None)
        cols.append(m)
        prev = m[0]
    return cols


def build_map():
    cols = map_cols()
    tmpl = "132px " + " ".join("16px" if c is None else "22px" for c in cols)
    h = [f'<div class="map-grid" style="grid-template-columns:{tmpl}"><span></span>']
    i = 0
    for c in cols:
        if c is None:
            h.append("<span></span>")
            continue
        t, m, d = INFO[c[2]]
        h.append(f'<button type="button" class="clabel" data-c="{i}" data-row="{slug(c[2])}" data-title="{plain(t)}" '
                 f'data-meta="{plain(m)}" data-desc="{plain(d)}"><span>{c[1]}</span></button>')
        i += 1
    for r, (k, v) in enumerate(THREADS):
        h.append(f'<button type="button" class="tlabel" data-t="{k}" aria-pressed="false">{v}</button>')
        i = 0
        for c in cols:
            if c is None:
                h.append("<span></span>")
                continue
            h.append(f'<span class="cell l{c[3].get(k, 0)}" data-c="{i}" data-r="{k}" style="--c:{i};--r:{r}"></span>')
            i += 1
    h.append(f'<div class="lane">{SWIMMER}</div><span></span>')
    boards = []
    for c in cols:
        if c is None:
            boards.append(None)
        elif boards and boards[-1] and boards[-1][0] == c[0]:
            boards[-1][1] += 1
        else:
            boards.append([c[0], 1])
    for b in boards:
        h.append("<span></span>" if b is None else f'<span class="btitle" style="grid-column:span {b[1]}">{b[0]}</span>')
    return "".join(h) + "</div>"


def build_mini():
    h = ['<aside class="mini" aria-hidden="true">', SWIMMER, '<div class="mini-grid">']
    for k, _ in THREADS:
        i = 0
        for c in map_cols():
            if c is None:
                h.append('<span class="gap"></span>')
                continue
            h.append(f'<span class="cell l{c[3].get(k, 0)}" data-c="{i}"></span>')
            i += 1
    ncol = len(map_cols())
    return "".join(h) + f'</div><p class="mini-label"></p></aside>', ncol


MINI, MINI_COLS = build_mini()
MINI = MINI.replace('<div class="mini-grid">', '<div class="mini-grid" style="grid-template-columns:'
                    + " ".join("5px" if c is None else "8px" for c in map_cols()) + '">')
hero = ('<section class="hero"><div class="map">' + build_map()
        + '</div>'
        '<div class="threads" role="group" aria-label="Highlight a topic"><span>highlight</span>'
        + "".join(f'<button type="button" data-t="{k}" aria-pressed="false">{v}</button>' for k, v in THREADS)
        + '</div></section>' + MINI)
home = ('<main id="main" class="home">' + hero
        + room("01", "Experience", lst(map(xp_home, xp)) + '<a class="text-link more" href="/work/">More →</a>')
        + room("02", "Research", lst(map(paper_row, papers)))
        + room("03", "Awards", lst(map(xp_home, awards)))
        + room("04", "Writing", lst(map(post_row, posts)))
        + "</main>"
        + '<script defer src="/assets/home.js?v=HOMEJS"></script>')
work = ('<main id="main" class="simple-page"><h1>Work</h1>'
        + room("00", "Education", lst(
            f'<div class="xp-row"><span class="xp-org">{o}</span><p class="xp-desc">{l}</p></div>' for o, l in edu))
        + room("01", "Experience", lst(map(xp_work, xp)))
        + room("02", "Awards", lst(map(xp_home, awards)))
        + "</main>")
research = ('<main id="main" class="simple-page"><h1>Research</h1>' + lst(map(paper_row, papers)) + "</main>")
writing = ('<main id="main" class="simple-page"><h1>Writing</h1>' + lst(map(post_row, posts)) + "</main>")

about_path = root / "about/index.html"
shell = about_path.read_text(encoding="utf-8")
# four tabs only; no Instagram in the footer
shell = re.sub(r'<a href="/work/"[^>]*>Work</a>', "", shell)
shell = re.sub(r'<a href="https://www\.instagram\.com/[^"]*"[^>]*>.*?</a>', "", shell)
m = re.search(r"<main[\s\S]*</main>", shell)
assert m
pre, old_about, post = shell[:m.start()], m.group(0), shell[m.end():]

# About: keep the heading, photo and first three paragraphs; condense the rest
head = re.match(r'<main[^>]*><h1>.*?</h1><img[^>]*>', old_about)
assert head
paras = re.findall(r"<p>.*?</p>", old_about)
assert len(paras) >= 3
about = (head.group(0) + "".join(paras[:3])
         + "<p>I recently had papers accepted into CoRL and NeurIPS workshops.</p>"
         + "<p>Before this, I studied pattern separation in the hippocampus at UC Irvine’s Center for the Neurobiology of Learning and Memory, running MRI experiments on human memory and attention. Now, I’m founding a startup working on world models and robotics.</p>"
         + "<p>I also compete in martial arts. If you’re ever in New York, drop me a message! Contact links are at the bottom of the page.</p>"
         + "</main>")

base = "https://stevenybuilder.github.io"
ABOUT_DESC = "Steven Yang works on efficient robot foundation models for continual learning."
NAV = {"home": '<a href="/" >', "research": '<a href="/research/" >', "writing": '<a href="/writing/" >',
       "about": '<a href="/about/" >'}


def page(title, desc, route, nav, body):
    h = pre
    assert ABOUT_DESC in h
    h = h.replace("<title>About Me — Steven Yang</title>", f"<title>{title} — Steven Yang</title>")
    h = h.replace(ABOUT_DESC, desc)
    h = h.replace('content="About Me"', f'content="{title}"')
    h = h.replace(f"{base}/about/", f"{base}/{route}")
    h = h.replace('<a href="/about/" aria-current="page">', '<a href="/about/" >')
    if nav:
        assert NAV[nav] in h, nav
        h = h.replace(NAV[nav], NAV[nav].replace(" >", ' aria-current="page">'), 1)
    return h + body + post


out = {
    "index.html": page("Steven Yang", "Steven Yang: world models, robot learning and interpretability.", "", "home", home),
    "work/index.html": page("Work", "Education and experience of Steven Yang.", "work/", None, work),
    "research/index.html": page("Research", "Publications by Steven Yang on world models, robot learning and interpretability.", "research/", "research", research),
    "writing/index.html": page("Writing", "Research reports and experiments by Steven Yang.", "writing/", "writing", writing),
    "about/index.html": page("About Me", ABOUT_DESC, "about/", "about", about),
}
homejs = hashlib.sha256((root / "assets/home.js").read_bytes()).hexdigest()[:10]
out["index.html"] = out["index.html"].replace("home.js?v=HOMEJS", f"home.js?v={homejs}")
for rel, html in out.items():
    (root / rel).write_text(html, encoding="utf-8")

ver = hashlib.sha256((root / "assets/site.css").read_bytes()).hexdigest()[:10]
for f in ["index.html", "work/index.html", "research/index.html", "about/index.html",
          "writing/index.html", "pick-it-up/index.html", "404.html"]:
    p = root / f
    t = p.read_text(encoding="utf-8")
    t = re.sub(r"site\.css\?v=[0-9a-f]{10}", f"site.css?v={ver}", t)
    t = re.sub(r'<a href="/work/"[^>]*>Work</a>', "", t)
    t = re.sub(r'<a href="https://www\.instagram\.com/[^"]*"[^>]*>.*?</a>', "", t)
    p.write_text(t, encoding="utf-8")
print("wrote", list(out), "css", ver)
