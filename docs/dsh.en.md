# Using Forget the Names in DeepSeek Harness

[中文](dsh.md) · [Home](../README.en.md) · [Plugin reference](../dsh-cognition-profile/README.md)

If the plugin is already running, go to **Settings → Forget the Names**. The built-in library and adaptive computation setting are enough for a first discussion.

![Forget the Names in DSH Web](images/ftn-en.png)

## Install from the FTN plugin index

Choose one installation method. If your DSH version does not offer custom indexes, use the local installation instructions below.

1. Under **Plugins → Experimental plugins**, enable **Custom plugin indexes**.
2. Open **Discover → Add index source** and paste the following URL. The FTN project maintains this index.

   ```text
   https://raw.githubusercontent.com/sakuranoerii/forget-the-names/dsh-index/index.json
   ```

3. Select **Forget the Names**. Check that the installation prompt lists the repository `sakuranoerii/forget-the-names` and directory `dsh-cognition-profile`, then install and enable the plugin.
4. Open **Settings → Forget the Names**. Make sure DSH has a model configured before you start a discussion.

## Install from a local directory

These steps were checked with FTN 1.0.1 in DSH Web 0.3.0-rc.4 with Node.js 24.24.0. You need a model configured in DSH to run a discussion. Menus and support for live library checks may vary by host version.

1. On the [repository home page](https://github.com/sakuranoerii/forget-the-names), choose **Code → Download ZIP** and extract the archive. In a terminal at the project root, install the plugin dependencies and run a local check.

   ```sh
   cd dsh-cognition-profile
   npm install --ignore-scripts
   npm run smoke
   ```

2. Open **Plugins**, use the arrow next to **Add plugin** to choose the third-party installation option, and enter the absolute path of the directory you just entered. It contains `index.js`, `package.json` and `cordis.patch.yml`. Keep it in place.
3. Enable **Forget the Names** and check that the component is running. If the plugin is listed but fails to load `@deepseek-ai/schemastery`, install its dependencies in the plugin directory and restart DSH.
4. Open the component or use **Settings → Forget the Names**. If you already installed the [TGZ in a plugin workspace](../dsh-cognition-profile/README.md), skip the local installation to avoid loading a second instance.

## Start a discussion

Use **View instruction** to read what the host agent will be asked to do. Choose **Copy instruction**, paste it into a new chat, and add your question. An unexpected observation, a conjecture, or the point where a derivation stalls is a good place to start. The profiles and research prompts are in Chinese. You can ask for replies in English. Check what your model provider can see before attaching research material.

By default, three authors work independently. A fourth perspective examines the original question and the three drafts. The host can ask an author to revisit an argument or invite a fresh check. In the final discussion, look for evidence that changed a judgment and disagreements that still need attention.

The plugin exposes a tool called `cognition_spark`. The host runs the model and manages the sessions. Ask whether each author finished before seeing the other drafts. If the host cannot separate sessions, follow the [manual walkthrough](../examples/README.en.md).

## What you can check after installation

| Check | What it establishes |
| --- | --- |
| Run [`node examples/host-check.mjs`](../examples/host-check.mjs) from a full source checkout | The prompts and routing match the example with fixed replies. This runs without DSH or a model. |
| Run `npm run smoke` in the plugin directory | The plugin registers, handles calls and unloads in a test host. |
| Run an exploration in your own DSH session | Look for `cognition_spark` calls, dispatches and replies in the available logs. A final answer alone cannot establish that the drafts were written in separate contexts. |

If a review depends on an attachment or an earlier argument, ask the host to check what the reviewer or author actually received. In 1.1.0 the tool inserts `material` automatically only when rendering the initial drafts. A request for revision does not automatically contain that author’s draft. See the [host guide](hosting.en.md).

## Check what is in use

- **Built-in library.** Of the 165 summary cards, 164 are eligible. Together with 65 full profiles, 47 of which overlap with eligible cards, this gives 182 distinct candidates. Automatic selection uses the full profiles by default.
- **Change library.** Enter a directory on the host or its `build/personas.json`. The matching `lenses/` can sit next to `build/` or next to the library directory. Press Enter to preview, check the source and counts, then choose **Use this library**. Custom summaries alone keep the built-in profiles for automatic selection.
- **Use built-in.** Choose **Change library**, then **Use built-in**, review the counts, and confirm. Start a new chat after changing libraries. Without live inspection, run `node scripts/check-library.mjs "/path/to/library"` in the plugin directory and configure the host manually. The page and the diagnostic script read up to 16 MiB per check.
- **Computation preference.** Changes save automatically. The host runs any calculation. Larger jobs require separate approval.
