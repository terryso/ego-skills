# ego-skills

This repo contains community Agent Skills for [ego lite](https://lite.ego.app/) and `ego-browser`.

Teach Codex, Claude, Cursor, and OpenClaw to automate a real Chromium that already has your cookies, through `ego-browser nodejs`.

[Chinese](README_CN.md)

> Status: [`pinterest-download`](./skills/pinterest-download/), [`instagram-saved-download`](./skills/instagram-saved-download/), [`wechat-channels-video`](./skills/wechat-channels-video/), [`wechat-article-ego`](./skills/wechat-article-ego/), [`kuaishou-video`](./skills/kuaishou-video/), [`bilibili-video`](./skills/bilibili-video/), [`youtube-video`](./skills/youtube-video/), [`douyin-video`](./skills/douyin-video/), [`teambition-ego`](./skills/teambition-ego/), [`x-post`](./skills/x-post/), [`xiaohongshu-ego`](./skills/xiaohongshu-ego/), [`zhihu-article`](./skills/zhihu-article/), and [`chatgpt-image-gen`](./skills/chatgpt-image-gen/). The project requires [ego lite](https://lite.ego.app/) and `ego-browser` on `PATH`. The plan is [PLAN.md](./PLAN.md). This is a star-only open source project. The license is [MIT](./LICENSE). It is not published to npm.

## Installation

There are four install options. The Claude marketplace and `npx skills` both read the GitHub default branch, `main`. Until a change is merged, install from a clone. Use option 3 or option 4.

### Option 1: Claude Code plugin marketplace

This option uses `.claude-plugin/marketplace.json` and `plugin.json`. The layout matches [terryso/claw-skills](https://github.com/terryso/claw-skills). Claude Code loads `skills/*/SKILL.md`.

```text
/plugin marketplace add terryso/ego-skills
/plugin install ego-skills
```

### Option 2: npx skills

The [`skills`](https://github.com/vercel-labs/skills) CLI needs Node.js 22.20 or newer. It discovers `skills/*/SKILL.md` and installs into the agents it finds, including Claude Code, Codex, Cursor, and OpenClaw. This repo does not publish an npm package.

```bash
npx skills add terryso/ego-skills
# one skill, one agent:
npx skills add terryso/ego-skills --skill pinterest-download -a claude-code
```

### Option 3: Git submodule

```bash
git submodule add https://github.com/terryso/ego-skills.git .agents/ego-skills
./.agents/ego-skills/scripts/install-skills.sh
```

### Option 4: Clone and copy or symlink

```bash
git clone https://github.com/terryso/ego-skills.git
cd ego-skills
./scripts/install-skills.sh            # ~/.agents/skills  (Codex and the shared path)
./scripts/install-skills.sh --agent claude     # ~/.claude/skills
./scripts/install-skills.sh --agent cursor     # ~/.cursor/skills
./scripts/install-skills.sh --agent openclaw   # ~/.openclaw/skills
./scripts/install-skills.sh --all
```

Those directories are the global paths from the public skills CLI. `EGO_SKILLS_HOME` overrides the default destination when you do not pass `--agent`.

`ego-browser` must be on `PATH`. The check is `command -v ego-browser`. Day-to-day browser work still follows `ego-browser skill`.

## Skills

| Skill | What it does |
|-------|----------------|
| [`pinterest-download`](./skills/pinterest-download/) | Through the Ego session, it searches and downloads images and MP4 files, and includes related pins, the board feed, and model thumbnails. Optional flags are `--min-width` and `--min-height`. |
| [`instagram-saved-download`](./skills/instagram-saved-download/) | Download your own Instagram Saved posts. Each skill checks its own login. |
| [`wechat-channels-video`](./skills/wechat-channels-video/) | Save a WeChat Channels video draft. Login-check first. It does not click Publish. It does not save the draft when the description readback, upload wait, or cover preview is unresolved. |
| [`wechat-article-ego`](./skills/wechat-article-ego/) | On mp.weixin.qq.com, save one WeChat Official Account article draft, or a 贴图 image post with `--kind tietu`, type 77. Login-check first. Nothing uploads without `--yes`. `--yes` only clicks 保存 or 保存为草稿. It does not click 发表, 群发, or 发送预览. |
| [`kuaishou-video`](./skills/kuaishou-video/) | Publish a local video to the Kuaishou creator platform. Login-check first. Success means the work shows as under review. An upload that times out, fails, or never becomes ready does not publish. |
| [`bilibili-video`](./skills/bilibili-video/) | Publish a local video to Bilibili. Login-check first. Nothing is submitted without `--yes`. `--type` must be selected and read back, or the submit stops. Two covers report their own slot sizes. Success is under review, with a BV URL or `identity: unconfirmed`. |
| [`youtube-video`](./skills/youtube-video/) | Publish a local video to YouTube Studio. Login-check first. Default visibility is private and Made for kids is No. Success is a video URL plus a processing status. |
| [`douyin-video`](./skills/douyin-video/) | Publish a local video to the Douyin creator center. Login-check first. Title is at most 30 characters. Defaults stay public, allow save, and publish immediately. Success is content management or a publish-success message. |
| [`teambition-ego`](./skills/teambition-ego/) | Read Teambition test plans and test cases through the Ego session. Login-check first. Phase 2a also creates, updates, sets status, and archives one case with `delete --yes`. It uses the browser session only. It does not use an Open API token. |
| [`x-post`](./skills/x-post/) | Post on X from the logged-in Ego session with `page.fetch` CreateTweet. Login-check first. Nothing is sent without `--yes`. Optional `--image` accepts up to 4 png, jpeg, or webp files. Each file is at most 5 MiB. Those images upload only with `--yes`. Success is `https://x.com/<screen_name>/status/<id>`. A lost or malformed response is `unknown`. Verify the timeline before retrying. The script does not resend. |
| [`xiaohongshu-ego`](./skills/xiaohongshu-ego/) | Publish one Xiaohongshu video note on the creator site. Login-check first. Nothing uploads without `--yes`. Notes must not contain links. Remove them from the copy, or pass `--strip-links`. Pass `--cover`, for example `cover-3x4.png`, through 选择图片上传 so it becomes the main cover. PK slots alone leave the thumbnail as the first frame for about 72 hours. Without `--cover` the platform keeps the first frame. Success is `https://www.xiaohongshu.com/explore/<noteId>`. |
| [`zhihu-article`](./skills/zhihu-article/) | Prepare one Zhihu article draft in the visible column editor. Login-check first. `preview` and `save-draft` without `--save-draft` are offline. `--save-draft` saves one draft and does not publish. `--publish` and `--yes` are refused. Public publishing is not implemented. Success is a reopened draft id, the 已保存 badge, and matching title, body, and image count. |
| [`chatgpt-image-gen`](./skills/chatgpt-image-gen/) | Enrich a prompt with the six domain axes, then create one image on the free ChatGPT website inside Ego. Login-check first. `enrich` and `generate` without `--yes` stay offline. `--yes` sends one prompt and saves the file to `--out`. Diagrams are SVG, not images. It does not use the Codex CLI or an API key. |

```bash
node skills/pinterest-download/scripts/download.mjs \
  --query wallpaper --count 2 --out "$HOME/Downloads/pinterest-ego"
```

```bash
node skills/instagram-saved-download/scripts/download.mjs \
  --count 5 --out "$HOME/Downloads/instagram-saved"
```

```bash
node skills/wechat-channels-video/scripts/check-login.mjs
```

```bash
node skills/wechat-article-ego/scripts/check-login.mjs
node skills/wechat-article-ego/scripts/save-draft.mjs \
  --markdown /absolute/path/to/article.md
node skills/wechat-article-ego/scripts/save-draft.mjs \
  --kind tietu \
  --title "标题最多二十字" \
  --text "正文。外链保持纯文本。" \
  --image /absolute/path/to/cover.jpg \
  --topic 话题
```

```bash
node skills/kuaishou-video/scripts/check-login.mjs
bash skills/kuaishou-video/scripts/publish.sh /absolute/path/to/video.mp4 "A short description #topic"
```

```bash
node skills/youtube-video/scripts/check-login.mjs
bash skills/youtube-video/scripts/publish.sh /absolute/path/to/video.mp4 "Title" "Description"
```

```bash
node skills/douyin-video/scripts/check-login.mjs
bash skills/douyin-video/scripts/publish.sh /absolute/path/to/video.mp4 "Title" "Description #topic"
```

```bash
node skills/teambition-ego/scripts/check-login.mjs
node skills/teambition-ego/scripts/tb.mjs testcase parse-url "https://www.teambition.com/project/PROJECT/testplan/PLAN/group/GROUP"
```

```bash
node skills/x-post/scripts/check-login.mjs
node skills/x-post/scripts/post.mjs --text "Draft only until you pass --yes"
node skills/x-post/scripts/post.mjs --text "Draft only until you pass --yes" --image /absolute/path/to/image.png
```

```bash
node skills/xiaohongshu-ego/scripts/check-login.mjs
node skills/xiaohongshu-ego/scripts/post-video.mjs \
  --video /absolute/path/to/video.mp4 --title "Title" --desc "Description" \
  --cover /absolute/path/to/cover-3x4.png
```

```bash
node skills/zhihu-article/scripts/check-login.mjs
node skills/zhihu-article/scripts/preview.mjs \
  --markdown /absolute/path/to/article.md
node skills/zhihu-article/scripts/save-draft.mjs \
  --markdown /absolute/path/to/article.md \
  --cover /absolute/path/to/cover.png \
  --expect-account "示例作者" \
  --save-draft
```

```bash
node skills/chatgpt-image-gen/scripts/check-login.mjs
node skills/chatgpt-image-gen/scripts/enrich.mjs \
  --idea "a ceramic cup" --domain product-shot
node skills/chatgpt-image-gen/scripts/generate.mjs \
  --idea "a ceramic cup" --domain product-shot \
  --out /absolute/path/to/image.png --yes
```

If the site is not signed in, the command exits `2` and prints how to log in once. It does not type a password. Tell the user to sign in inside Ego Lite.

Pinterest results improve after sign-in. Instagram Saved is not visible anonymously. WeChat Channels sessions expire quickly. Kuaishou creator publish stops at the login QR code until someone scans it. YouTube uploads work best when that channel is already signed in inside Ego. Douyin creator publish works better when that account is already signed in inside Ego. Teambition test plans are readable and single cases can be updated after signing in to teambition.com inside Ego. X posts send only after x.com is signed in inside Ego and the draft is confirmed with `--yes`. Xiaohongshu posts one video note only after creator.xiaohongshu.com is signed in and the plan is confirmed with `--yes`. A passed `--cover` must change the main cover through 选择图片上传 before 发布. WeChat Official Account articles save one draft only after mp.weixin.qq.com is signed in and the plan is confirmed with `--yes`. A visible account switcher with more than one name stops before that save. Zhihu article drafts stay offline until `--save-draft`, and only after www.zhihu.com is signed in inside Ego. `--save-draft` does not publish. ChatGPT images are created on chatgpt.com inside Ego after login-check, and only after `--yes`. The skill does not use the Codex CLI or an API key.

See each skill's `references/login.md`.

## Why ego

Scripts run in your Ego profile. Sites you already use do not show a new login page. A cloud browser shows a new login page. Each skill is markdown plus a small script: `SKILL.md`, `agents/openai.yaml`, `scripts/`, `references/`.

This repo is for GitHub stars and agent reuse. It has no SaaS and no paid tier. The roadmap is [PLAN.md](./PLAN.md). The test command is `npm test`. Coverage is in [ACCEPTANCE.md](./ACCEPTANCE.md).

## Contributing

External pull requests are welcome for runnable ego-browser skills. A CLI or MCP wrapper that does not use `ego-browser` belongs in [claw-skills](https://github.com/terryso/claw-skills) or your own repo. Use `npx skills add` for your own repo.

The guide is [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md). Short version:

- Open a skill-request issue, then run `npm run new-skill -- <id>`. The command copies `skills/_template/`.
- One skill per PR. Frontmatter bins include `ego-browser`. Login soft-fails with exit `2`. Do not store passwords. Do not include personal absolute paths. Do not use Playwright as the primary path.
- Video publish skills name the success state in `SKILL.md`. The caller supplies the local file. Do not auto-click a Publish control that needs a human QR scan. WeChat Channels stays draft-only.
- The license is MIT. Check the box on the PR. There is no DCO or CLA. `npm test` must pass. c8 line coverage must be at least 80%. GitHub Actions on pull requests and `main` runs `npm ci`, skill hygiene, and `npm test`. It does not log in to Ego.
- A local Ego smoke is encouraged. Merge does not require it. Maintainers may add the `needs-ego-smoke` label.

## License

[MIT](./LICENSE)
