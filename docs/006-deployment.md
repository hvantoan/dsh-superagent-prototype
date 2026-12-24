# 006 Deployment

Use this guide to install, configure and operate vt-agents. It covers accounts, startup checks, upgrades and troubleshooting, building on [001 Domain model](001-domain.md) through [005 Panel](005-panel.md).

## What runs

- **A dedicated DeepSeek Harness profile**, called `vt-agents` in this guide. Create it from the Web profile template. It loads the bundle and serves its panel on `127.0.0.1`. Keep it separate from the profile you work in: the plugin changes process-wide `PATH` and git settings, and its process needs independent restarts and upgrades.
- **An agent GitHub account.** The agent comments, pushes branches and opens pull requests as this account, through a GitHub CLI signed in only as that account.

Plugin configuration holds the state directory and machine limits. Use the panel for everything else: Sources for the repositories and accounts, Policy for allowed lists, and Execution for Projects with their roots, commands and repository mappings.

### Permissions and isolation

The bundle defines `vt-agents-worker` for Executors and `vt-agents-router` for the main Session. They appear in the DeepSeek Harness preset list but are intended only for vt-agents. Do not select them for personal Sessions or disable their configuration rows. The application needs them to create and resume its Sessions.

Opening a blank managed Session in the Web UI can select the profile's default preset. vt-agents restores its role-specific preset before the first turn.

Both presets run with `danger-full-access` as the operator's OS user and read messages from subscribed Threads. Account wrappers choose the agent's credentials by default; they do not isolate the process. A worker can execute programs by path and read the operator's home directory. For isolation, use a dedicated OS account containing only the agent's credentials.

## Prerequisites

- Node.js 24.22.3+ or 26.13.1+, pnpm, git 2.32+, Python 3.8+ and tmux
- GitHub CLI (`gh`) 2.48 or later. The agent CLI field must point to a `gh` wrapper; the host relies on its subcommands and output formats.
- One or more repositories on github.com; GitHub Enterprise Server is not supported. To create a checkout per Ticket, keep a local clone from which the prepare command can add worktrees. Install `git-lfs` if a repository uses Git LFS. Setup verifies push access to every configured repository and names the one that fails.
- A model provider configured for DeepSeek Harness. vt-agents uses the profile's default model unless the Eval or Execution settings name another.

## Accounts

### Agent GitHub account

1. Create a GitHub user account for the agent and give it write access to each repository it will work on. A GitHub App cannot be the agent, because vt-agents reads the account's notifications.
2. Give it a GitHub CLI that uses only its own credentials:

   ```sh
   mkdir -p ~/.local/bin
   cat > ~/.local/bin/gh-agent <<'EOF'
   #!/bin/sh
   GH_CONFIG_DIR="$HOME/.config/gh-agent" exec gh "$@"
   EOF
   chmod +x ~/.local/bin/gh-agent
   gh-agent auth login
   gh-agent api user --jq .login
   ```

   Sign in as the agent account; the last command prints its login. vt-agents reads the login the same way.

## Install

Run this block once, on a machine that has no `vt-agents` profile yet:

```sh
npm install -g @deepseek-ai/dsh@0.3.0-rc.3
git clone <this repository> vt-agents && cd vt-agents
pnpm install && pnpm build
dsh vt-agents --from-default-profile web --dump-config > /dev/null
dsh plugin --profile vt-agents add "link:$PWD"
```

The pinned version above is public; other versions must satisfy `engines.dsh` in `package.json`.

The fourth command creates `~/.dsh/profiles/vt-agents` from the DeepSeek Harness Web template. The fifth installs this bundle. Set `DSH_HOME` to relocate the default `~/.dsh` directory.

Run the profile-creation command only for a new installation. If the profile already exists, that command replaces it and deletes its `cordis.patch.yml`, including machine configuration. Do not use it for upgrades.

### Install from built packages

CI (`.github/workflows/packages.yml`) builds every DSH package in this repository, the vt-agents bundle and each plugin under `plugins/`, into the tarball DSH installs. Each push and pull request uploads them as the `dsh-packages` workflow artifact; pushing a `v*` tag attaches them, with `packages.json` (name, version, sha256), to a GitHub Release. Install one without a checkout:

```sh
dsh plugin --profile vt-agents add https://github.com/<owner>/<repo>/releases/download/<tag>/vt-agents-<version>.tgz
```

`node scripts/pack-packages.mjs --out <dir>` produces the same tarballs locally. CI also fails when a committed plugin `client.js` is stale; rebuild the plugin and commit it.

## Machine configuration

Copy [examples/profile.cordis.patch.yml](../examples/profile.cordis.patch.yml) to `~/.dsh/profiles/vt-agents/cordis.patch.yml`, replacing that file, and replace every `<placeholder>`. The `webserver` entry sets the panel's port.

| Key | Required | Meaning |
| --- | --- | --- |
| `stateDir` | yes | Absolute path: the database, the lock, the command shims in `worker-bin`, the agent's git configuration and, by default, the Ticket directories in `work`. Back it up before upgrades |
| `promptMaxChars`, `admissionContextMaxPages`, `admissionContextTimeoutMs` | no | The largest saved prompt configuration, and how many Thread pages one assessment reads within what time |

After the first start, edit machine limits in **Settings → Deployment** or the DeepSeek Harness Plugin Manager. Changes apply without restart. `stateDir` cannot be changed there. Invalid values or unknown configuration keys prevent startup; the log identifies the key.

## Start and stop

```sh
scripts/vt-agents start
scripts/vt-agents status
```

`start` runs `dsh --profile vt-agents` in tmux session `dsh-vt-agents`, or `dsh-<profile>` for another profile. It waits up to one minute for the runtime to become ready or report a setup requirement. On a first run it prints the missing setup information. It refuses duplicate instances, including ones started outside this script.

`stop` and `restart` request graceful shutdown and wait up to five minutes for Executors. They never force-kill the process or touch other tmux sessions. They refuse to run from inside the target DSH process or its subprocess scope, because stopping the host terminates that scope before a restart can start it again; run them outside DSH or detach with `systemd-run --user --no-block`.

`status` prints process ids, health and setup problems. For a different profile or port, use `--profile` and `--url`, or set `VT_AGENTS_PROFILE` and `VT_AGENTS_URL`.

`status`, `start` and `restart` exit with one of four codes:

| Code | Meaning |
| --- | --- |
| 0 | The service runs normally |
| 1 | It does not run, runs twice, does not answer, or its runtime reports an error; a restart may fix it |
| 2 | It runs, but a part other than the runtime, such as a Source or a Policy sync (`sync:<source id>`), reports an error; a restart does not fix it |
| 3 | It runs and waits for setup; a restart does not fix it |

A Source that is still starting counts as normal operation.

`status` returns failed parts and their details under `errors`, and setup requirements under `setup`. `start` and `restart` print those problems as lines; they exit 1 if the service never comes up. Only an intentional `stop` pauses automatic recovery.

Each profile stores logs and control files under `.artifacts/`:

- Startup logs: `vt-agents-<profile>-<date>-<time>-<pid>.log`, where the pid belongs to the script. The newest 20 are kept.
- Control files: `control/profiles/<profile>/`, containing the stop marker, lock and process id.

Open the URL printed in the log, then choose **vt-agents** in the sidebar.

### Hourly check

Create the hourly check in the DeepSeek Harness profile you normally use, not in `vt-agents`. It must keep running when the agent service is down. Ask an agent in that profile to create an hourly schedule using this prompt, with the checkout path filled in:

```text
Check vt-agents: run `scripts/vt-agents --profile vt-agents status` in <checkout>. Exit 0: do nothing and say nothing. Exit 2: do not restart; tell me each part under `errors` with its detail, unless you already told me about the same ones. Exit 3: do not restart; tell me what `setup` says setup needs, unless you already told me. If it reports manually_stopped: true, leave it stopped. Otherwise (exit 1) run `scripts/vt-agents --profile vt-agents --respect-stop restart`, which exits the same way: 0 means it recovered, so say nothing; 2 and 3 are reported as above; if it exits 1 or fails otherwise, read the newest .artifacts/vt-agents-vt-agents-*.log and the Troubleshooting section of docs/006-deployment.md, fix what you can, and tell me what was wrong and what you did.
```

`--respect-stop` preserves an intentional stop. Only `stop` writes the marker; `start` clears it. `restart` writes no marker, so the check can recover a restart whose shutdown timed out.

## Settings

Setup must succeed before polling or work starts. Overview lists missing requirements and links to their settings. A settings change runs setup again. If you fix something outside the application, such as CLI authentication, choose **Check again**.

1. **Sources.** Add one or more GitHub repositories (`owner/name`) and the agent CLI, for example `/home/me/.local/bin/gh-agent`. Each repository row has its own switches `observeIssues`, `observePulls`, `observeComments` and `observeCi`, off by default; a repository absent from the list is never polled or received. Requests normally arrive through the agent account's notifications. A new Issue or comment mentioning the account arrives on the next poll; adding a mention by editing an existing Issue body does not. Post a new comment instead.
2. **Policy.** The two example rules can be edited or removed. Under **On each Source**, add the GitHub accounts who may ask for work; until the list has someone, no request can become a Ticket.
3. **Execution.** The Executor's fallback model, concurrency and blocked commands, then one or more Projects. A Project names its repository root (where the prepare command runs), its ticket directory root, its test command and optionally its own model and GitHub repository (`owner/name`). A Trigger from a repository a Project names creates its Ticket under that Project; any other repository uses `default`. Two Projects cannot name the same repository, compared without case. A Project without a test command cannot create or launch Tickets. Each Ticket's environment carries its repository in `VT_AGENTS_GITHUB_REPOSITORY`, so a prepare command can give it a checkout of that repository:

   ```sh
   git -C /home/me/src/widgets fetch --no-tags "https://github.com/$VT_AGENTS_GITHUB_REPOSITORY.git" "${VT_AGENTS_GITHUB_PR_HEAD:-HEAD}:refs/vt-agents/$VT_AGENTS_TICKET" &&
   git -C /home/me/src/widgets worktree add -b "agent/$VT_AGENTS_NAME" "$VT_AGENTS_DIR" "refs/vt-agents/$VT_AGENTS_TICKET"
   ```

   List personal CLIs, such as one signed in to your own account, as blocked commands.
4. **Prompts.** Set the team sections: the GitHub disclosure line, review bots, the commit author and the auto-merge condition.

### Management API

The panel uses a local HTTP API that agents can also call. `SETUP.md` uses it to save settings, and the service script reads `GET state`.

Send requests to `http://127.0.0.1:<port>/orchestrator/api/` with `x-orchestrator-request: 1`. Requests to a loopback host (`127.0.0.1:<port>` or `localhost:<port>`) are allowed without login, for local agents and the service script; their `Origin`, when present, must be `http://<host>`. Requests under any other authority accepted by DeepSeek Harness (a reverse proxy or tailnet host named in `connection.trustedHosts`) require a signed-in DeepSeek Harness session cookie; requests without one receive 401, and a missing marker header or a mismatched `Origin` receives 403.

API saves have the panel's permissions. They can change execution environment and setup account fields, unlike saves made through the main Session's tools.

Agents may rely on these routes and fields. The other routes in `src/app/api.ts` serve the panel and change with it.

| Request | Answer |
| --- | --- |
| `GET state` | What every page reads: `setup`, whose `problem` is `null` or a setup problem with `place`, `code`, `values` and `detail`, and `accounts` once setup resolved them; `health`, an entry per part, below, with `state` (`starting`, `ready`, `paused` or `error`), `detail` and `at`; `load`, the Executor Sessions `running`, the Tickets `queued` and `maxWorkers`; `paused`; and `masterId` |
| `GET settings` | `blocks`: `policy`, `eval`, `executor` and `projects`, each with its `value` and its `revision`; `sources`: the Source instances, each with `id`, `kind`, `installed`, its block's `value`, `{"enabled": …, "config": {…}}`, and `revision`, its kind's form, and its setup `problem` when it has one; `policyVersion`; and `environment`, the execution environment's `root` and `variables` |
| `GET sources` | Each Source's status: `state` (`missing`, `off`, `error`, `setup`, `starting`, `paused` or `ready`), the `health` of its parts, its setup `problem`, the last day's `stats`, the Triggers it `filtered` in that day, and the messages it `dropped` in that day, newest drop first, each with its `channel`, `preview`, `ticket` (`id` and `title`) when it was for one, its `thread` when the store has it, and `dropped.at` and `dropped.reason`, `channelGone` or `channelIgnored` |
| `PUT settings/<block>` with `{"value": …, "revision": n}` | Saves one block: `saved`, the block's new `revision`, `policy_changed` and `restarting`. `value` is the whole block, as `GET settings` holds it; a missing key takes its default |
| `POST executor/pause` with `{"paused": true}` or `false` | Pauses or resumes processing: `paused` |
| `POST setup/check` | Runs setup again by restarting vt-agents: `restarting: true`. Refused when setup has nothing to fix |
| `POST policy-sync/<source id>` | Syncs that Source's allowed list now: `policy`, the Source's part as saved |
| `GET prompts`, `PUT prompts` with `{"config", "baseRevision"}` | Reads the prompt configuration: `current`, with its `revision` and `config`, `defaults`, `sections`, the team sections in the order Sessions read them, `skillName`, the pattern of a team skill's name, `builtin`, the names a team skill cannot take, and `skillPrefix`, which Sessions load a skill's name under. Or saves it: the new `revision` |
| `POST tickets/<id>/retry`, `POST tickets/<id>/stop` | Retries or stops a Ticket, as the panel does |

Health entries are grouped by responsibility:

| Entry | Reports |
| --- | --- |
| `runtime` | The application itself |
| `models` | Sessions waiting on a model-budget retry |
| `evals` | Unavailable Evals from the last hour with no later judgement or dismissal |
| `assessment`, `launch`, `delivery`, `verify`, `relay`, `notice`, `reply` | Stored work described in [003 Execution](003-execution.md); delivery counts waiting work, while reply covers Channel messages |
| `worker` | Executor Session event handling; appears after its first failure |
| `memory` | RAM admission: `paused` while a start waits, or `error` when a Project's estimate exceeds the whole budget; a failed sample also reports `error` until the next successful one |
| `github` | Source polling |
| `sync:<source id>` | Allowed-list synchronization |

A refusal has a status and `error`, its English text:

- 400: an invalid value (`issues`, each with its `path`), a failed account check (`setup`), a fixed refusal (`code` and `values`), or a body that is not JSON or is too large.
- 404: something that does not exist.
- 409: a stale revision.
- 500: anything else.

The blocks:

- `source:github`: `{"enabled": true, "config": {"repositories": [{"repository": "acme/widgets", "observeIssues": true}], "cli": "/home/me/.local/bin/gh-agent"}}`. `repositories` holds at least one `owner/name` row, without case-insensitive duplicates; each row's switches `observeIssues`, `observePulls`, `observeComments` and `observeCi` are off by default and receive every new Issue, new pull request and comment in that repository and its default branch's CI. The agent CLI is shared by all repositories.
- `policy`: `{"rules": […], "sources": {"github": {"allowed": [{"id": "<login>"}], "bots": [{"id": "dependabot[bot]"}], "admission": {"acme/widgets:issue": {"unlistedAddressed": "explicit"}}}}}`. `bots` lists the bots whose messages may become inferred candidates. An `admission` row is keyed by `<owner>/<name>:<scope>`, where `<scope>` is `issue`, `pull`, `comment` or `ci`; an unset cell takes its default (see [002 Authorization](002-authorization.md)).
- `eval`: `mode`, `timeoutSeconds` and `model`.
- `executor`: `model` (the fallback for Projects without one), `maxWorkers`, `ramBudgetMb` and `blockedCommands`. `ramBudgetMb` is the RAM budget for workers in MB; 0 disables the memory gate and leaves concurrency to `maxWorkers`. The processing pause is a setting of its own, `paused`, which `POST executor/pause` sets.
- `projects`: a non-empty array of `{"id", "enabled", "repoRoot", "executionRoot", "prepare", "testCommand", "githubRepository", "ramP90Mb", "model"}`. `githubRepository` is an optional `owner/name` whose Triggers route to the Project; unmatched repositories route to `default`, and duplicate repositories are refused. Empty roots default to `<stateDir>/work` and `<stateDir>/work/<id>`. `ramP90Mb` is the declared working-set estimate in MB, used until the RAM sampler has five samples for the Project; 0 disables the estimate for that Project. A disabled Project, or one with an empty `testCommand`, cannot create or launch Tickets; a Project with open Tickets cannot be deleted. The `testCommand` also proves every `ready` report: it runs in the Ticket's directory, and only exit 0 records the report as ready. Verification writes pid files under `<stateDir>/verify` and gives the command ten minutes.

Changing a repository name or CLI runs the corresponding setup check first. A failed check returns 400 with details in `setup`. A successful repository or account change, or any save while setup is pending, returns `restarting: true`; changing only observe switches applies without restart. The API is temporarily unavailable while the application restarts.

```sh
api=http://127.0.0.1:3082/orchestrator/api
rev=$(curl -s -H 'x-orchestrator-request: 1' $api/settings | jq '.sources[] | select(.id == "github") | .revision')
curl -s -X PUT -H 'x-orchestrator-request: 1' -H 'content-type: application/json' $api/settings/source:github \
  -d "{\"value\": {\"enabled\": true, \"config\": {\"repositories\": [{\"repository\": \"acme/widgets\"}, {\"repository\": \"acme/api\", \"observePulls\": true}], \"cli\": \"$HOME/.local/bin/gh-agent\"}}, \"revision\": $rev}"
```

## Setup checks

Setup uses the DeepSeek Harness subprocess service, as worker shells do. It removes environment variables whose names contain KEY, PASSWORD, SECRET or TOKEN.

Setup authenticates the agent account once, verifies push access to every configured repository, writes the worker environment, and checks that git uses only the agent credentials for github.com.

The process environment that setup writes:

- **Command shims** in `<stateDir>/worker-bin`, first on `PATH`: `gh` runs the agent's CLI; blocked commands fail. A shim removes its own directory from `PATH` before it runs its target.
- **git configuration** in `<stateDir>/worker-gitconfig`: replaces the operator's global and system git configuration. It selects the agent CLI as the github.com credential helper, rewrites GitHub SSH addresses to HTTPS and defines Git LFS filters. Personal git settings such as an HTTP proxy do not apply. No commit identity is set here, git never prompts for credentials, and `GH_TOKEN` and `GITHUB_TOKEN` are removed.

A file in `worker-bin` or `worker-gitconfig` that vt-agents did not write stops setup. A Ticket directory inside a git repository whose own configuration adds credentials fails the Ticket.

## Try it

From an allowed GitHub account, open an Issue or post a comment containing `@<agent login> <request>`. Within a polling interval (one minute by default), Overview should show a Ticket. The agent acknowledges the request, works in its own Session and directory, and delivers in the original conversation.

## Upgrade

1. Wait until no Executor is in the middle of a turn.
2. Back up `<stateDir>/orchestrator.sqlite`.
3. If upgrading from a version on DSH 0.2.x, first install Node.js 24.22.3+ (or 26.13.1+) and DSH 0.3.0-rc.3: `npm install -g @deepseek-ai/dsh@0.3.0-rc.3`. This version supports DSH 0.3.x only.
4. Run `git pull && pnpm install && pnpm build`.
5. Run `scripts/vt-agents restart` and inspect its status.

A restart ends running Assignments and starts replacements with recovery notes. Team text and overridden prompt parts are retained; parts without overrides follow the new defaults. Review parts marked **Default updated** after upgrading.

A database migrated by a newer version cannot be opened by an older one. Rollback therefore requires the pre-upgrade backup. After upgrading DeepSeek Harness itself, restart the running instance so the panel loads matching artifacts.

Schema 13 creates a `default` Project from the old shared execution settings but leaves its test command empty, because the previous version had none. Until an operator sets that Project's roots and test command in Execution settings, panel creation is refused and open Tickets fail with `projectIncomplete` on their next launch. Pending messages for the retired Feishu Source are marked dropped with `channelGone` instead of retrying forever.

Schema 14 renames the project from `dsh-superagent` to `vt-agents`. It rewrites `dsh-superagent-` skill names and `DSH_SUPERAGENT_` variables in the fields that reference them — Policy rule instructions, Project prepare and test commands, and current prompt sections, skills and overrides — to `vt-agents-` and `VT_AGENTS_`. Repository names, paths, Project IDs, rule names and unrelated text stay as saved, as do earlier settings revisions and original prompt configs kept for comparison. When the current settings change, the migration appends an internal settings revision whose Policy version matches the active Policy, so Tickets created after upgrading link to that revision. Messages queued before the upgrade and GitHub reply comments that already carry the old marker are still recognized.

Schema 15 adds multiple GitHub repositories. It turns the flat GitHub Source configuration (`repository` and one set of observe flags) into one `repositories` row, and qualifies existing GitHub Threads, Triggers, Channels, Ticket bindings, Decisions, outbox receipts and state keys with the configured repository. Policy admission rows move from the Source-wide scopes `issues`, `pulls`, `comments` and `ci` to repository-qualified scopes such as `acme/widgets:issue`; when that changes the active Policy, the migration appends an internal settings revision whose Policy version matches it. A GitHub Source that named no repository stays empty and still needs its repository on the GitHub card.

After upgrading from a version named `dsh-superagent`, also:

- Change the profile's `cordis.patch.yml` row `- id: dsh-superagent` to `- id: vt-agents`. Keeping the profile folder and its state directory is fine; new installations use `vt-agents` for both.
- Replace the old `scripts/dsh-superagent` command with `scripts/vt-agents`. The default profile is now `vt-agents`, or pass `--profile <old name>` or set `VT_AGENTS_PROFILE`.
- Rename any environment variables set outside the profile from `DSH_SUPERAGENT_*` to `VT_AGENTS_*`.
- The GitHub repository and remote are not renamed by the upgrade.

### Agent presets

The worker and router presets move shell commands to the background after 5 seconds. A Session cannot load without its preset. Keep the `vt-agents-worker` and `vt-agents-router` rows in `cordis.patch.yml` while their Sessions are in use; otherwise resume fails with `agent-preset/not-found`.

## Troubleshooting

Setup problems appear on the overview with a link to the fix, in the panel's language; the log and the API show the English text below.

| Symptom | Cause and fix |
| --- | --- |
| `The agent GitHub CLI is not set.` | Set the agent's CLI on the GitHub card |
| `The agent GitHub CLI was not found.` | Set the wrapper's absolute path, or a command name on `PATH` |
| `The agent GitHub CLI cannot read its account` | Sign the wrapper in with `auth login` |
| `@… cannot read …` or `@… cannot push to …` | Give the agent account write access to the repository |
| `The GitHub Source names no repository.` | Add at least one repository, `owner/name`, on the GitHub card |
| A Ticket fails with `The prepare command failed: …` | The output names the cause, such as a wrong clone path; fix the command, then retry the Ticket |
| `git does not read the github.com credential configuration vt-agents writes` | Install git 2.32 or later |
| A Ticket fails with `The git configuration of the repository in … sets …` | Remove the named credential or `http.*.extraheader` settings from the clone's `.git/config` |
| `… was not written by vt-agents` | Move the named file out of `<stateDir>/worker-bin` or `<stateDir>/worker-gitconfig`, or choose another `stateDir` |
| `status` exits 2 | A part reports an error, which a restart does not fix: `errors` names each part, as listed under Management API, with its detail; each part clears its own entry once it works again |
| `status` exits 3 | Setup waits: `setup` says what is missing, and the overview links to the setting that fixes it |
| `status` exits 1 | The service does not run, runs twice, does not answer, or its runtime reports an error; the output and the newest log say which |
| `… timed out after 90 s`, `… was stopped by …`, `… exited with code …` or `… could not run: …` | A CLI failed without printing why; run the named program by hand as the operator's user to see its own message |
| The panel says vt-agents is not answering | It is restarting, or did not start because of its configuration; the DeepSeek Harness log names the cause |
| `vt-agents configuration has keys it does not use` (log) | Remove the named keys; the message says where each value lives now |
| The log says the plugin is incompatible with the running dsh | Install a DeepSeek Harness version within the `engines.dsh` range |
| The panel shows "Failed to load plugins" after a DeepSeek Harness upgrade | Restart the running instance |
| Nothing happens after a mention | Check that the author is on the Source's allowed list, the Source is on, and processing is not paused. On GitHub, a mention added by editing an Issue's body is not received; mention the agent in a comment |
