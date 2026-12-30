# Steven Yang

Personal site and interactive research notes at [stevenybuilder.github.io](https://stevenybuilder.github.io/).

Edit the pages in scripts/profile.mjs, the illustrations in scripts/art.mjs and the shared layout in scripts/build.mjs. The globe projects the [2016 Black Marble map from NASA Earth Observatory](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/) onto a sphere in the browser. The paddle video and poster come from [RGB to 3D asset](https://github.com/stevenybuilder/rgb-to-3d-asset).

Build with Node.js and serve the repository root.

    node scripts/build.mjs
    python3 -m http.server 4173 --bind 127.0.0.1

For browser checks, install playwright-core and Google Chrome, then run the following command with the server running.

    node scripts/qa_site.mjs output/qa http://127.0.0.1:4173

The π0.5 article lives in content/pick-it-up.html. Its figures use recorded experiment data. Downloadable data and source hashes live in assets/data/. Robot clips come from the archived recordings. See the [experiment code](https://github.com/stevenybuilder/mechinterp-vla).

To regenerate the article assets from the research archive, install NumPy, Matplotlib and FFmpeg and run python3 scripts/prepare_assets.py /path/to/research-archive. The archive is optional for ordinary site builds.

The background photograph of Canadarm2 is [ISS060-E-007151](https://www.nasa.gov/image-article/tip-of-canadarm2-robotic-arm-seemingly-stares-camera/), photographed aboard the International Space Station in July 2019. Image credit NASA.
