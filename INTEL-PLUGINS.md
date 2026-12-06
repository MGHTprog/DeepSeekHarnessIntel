# Integrated plugin preset

This independent community distribution is based on DeepSeek Harness. Plugins retain their original authors and licenses. Runtime dependencies are fetched from npm at the pinned versions; private user configuration, credentials, sessions and user data are never build inputs. The official DSH Codex plugin follows the bundled Harness version.

| Package | Pinned version | License | Upstream |
|---|---|---|---|
| @deepseek-ai/dsh-subagent-codex | 0.2.3-alpha.2 | MIT | https://github.com/deepseek-ai/deepseek-harness |
| @linxin666/dsh-client-ui-git-graph | 0.4.14 | Apache-2.0 | https://github.com/zhu1090093659/dsh-web |
| @linxin666/dsh-ssh | 0.4.22 | Apache-2.0 | https://github.com/zhu1090093659/dsh-web |
| @liustack/modlens | 3.27.6 | MIT | https://github.com/liustack/modlens |
| @michengai/dsh-agency-agents | 1.3.2 | Apache-2.0 | https://github.com/MichengAI/dsh-agency-agents |
| @michengai/dsh-archive-manager | 1.5.0 | Apache-2.0 | https://github.com/MichengAI/dsh-archive-manager |
| @michengai/dsh-code-review | 1.0.15 | Apache-2.0 | https://github.com/MichengAI/dsh-code-review |
| @michengai/dsh-codex-ui | 2.4.5 | Apache-2.0 | https://github.com/MichengAI/dsh-codex-ui |
| @michengai/dsh-skills-manager | 1.5.5 | Apache-2.0 | https://github.com/MichengAI/dsh-skills-manager |
| @vectorize-io/hindsight-coding-agents | 0.8.8 | MIT (upstream repository) | https://github.com/vectorize-io/hindsight |
| billion-context | 0.1.218 | MIT | https://github.com/ranxianglei/billion-context |
| cc-safety-net | 2.8.3 | MIT | https://github.com/kenryu42/cc-safety-net |
| dsh-better-sidebar | 0.33.0 | MIT | https://github.com/omdsh-dev/DSH-better-sidebar |
| dsh-boot-suite | 2.16.16 | MIT | https://github.com/LeeRolling/dsh-boot-suite |
| dsh-codex-effort-slider | 1.1.9 | MIT | https://github.com/Microqian2th/dsh-codex-effort-slider |
| dsh-codex-subscription | 3.2.30 | MIT | https://github.com/WSL043/dsh-codex-subscription |
| dsh-codex-subtask-cli | npm:@openai/codex@0.167.0 | Apache-2.0 | https://github.com/openai/codex |
| dsh-context | 0.87.1 | Apache-2.0 | https://github.com/bowenliang123/dsh-context |
| dsh-cost-meter | 1.9.92 | MIT | https://github.com/Han-1413141/dsh-cost-meter |
| dsh-ffmpeg | 0.7.21 | MIT | https://github.com/STARDUSTLC666/dsh-ffmpeg |
| dsh-mcp-connector | 0.2.120 | MIT | https://github.com/duhu2000/dsh-mcp-connector |
| dsh-mobile-plugin | 0.5.123 | MIT | https://github.com/WNLUO/dsh-mobile-plugin |
| dsh-plugin-wallpaper-engine | 1.4.3 | MIT | https://github.com/elysia395/dsh-wallpaper-engine |
| dsh-unlag | 1.17.11 | MIT | https://github.com/regrevia/dsh-unlag |
| dshmarket | 1.84.1 | MIT | https://github.com/dsh-market/dsh-market |

The preset initializes once per Intel profile. Removing a plugin is preserved on subsequent launches. Configuration is kept in `~/.dsh-intel`, independently of the official application. Integrations requiring credentials remain unconfigured until the user configures them.
