# aws-test

Static Sydney Harbour page for AWS Amplify Gen 3. Edit the files in `src/`.

## Local preview

With Node.js 22 and npm installed, run these commands from this directory.

```sh
npm install
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000/ and check that the illustration loads and the Sydney clock advances. Rebuild after editing. Python is only needed for the preview server.

## Publishing

Amplify runs the install and build commands above and publishes `dist/` on pushes to `main`. Keep generated files out of Git. Add new public assets to the file list in `build.mjs`.

## Lambda greeting

The production page fetches a public greeting from the json Lambda function in ap-southeast-2. The function URL allows browser reads from the production origin only. Local previews and failed requests keep the static Sydney Harbour caption. The clock and illustration work without the API.
