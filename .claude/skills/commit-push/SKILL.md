---
name: commit-push
description: Commit the current changes in this test framework and push them to the existing GitHub repository, after checking that no secrets are included. Use when the user asks to commit, push, save or upload their code.
---

# Commit and push

Push to the repository already configured as `origin`, on the current branch. If the user asked only to
commit, stop after step 5.

## Safety rules

- Never commit `.env`, reports, traces, screenshots or videos. Never use `git add -f`.
- Never open or print `.env`, or print a matched secret. Report the file name only.
- Never use `--force`, `reset --hard`, `--amend` on a pushed commit or `--no-verify` unless the user asks.
- Do not add, change or remove remotes. Do not change Git settings without asking.

## Steps

1. **Find Git.** If `git` is not on PATH, call `& "$env:ProgramFiles\Git\cmd\git.exe"` in its place.
2. **Look before staging:** `git status --short --branch`, `git diff` and `git remote -v`. If there is
   nothing to commit, say so, and push only if the branch is ahead of `origin`. If `origin` is missing,
   ask the user for the repository.
3. **Stage** the files that belong to this change, by name. Ask about any file that looks unrelated,
   temporary or unexpected.
4. **Check the staged changes for secrets**, from the project root. It loads `.env` with `dotenv` and
   prints only file names and a count. It must print `0`; otherwise unstage, and tell the user. If it
   fails to run, do not commit; install the dependencies and run it again.

   ```powershell
   @'
   const { execFileSync } = require('child_process');
   const env = {};
   require('dotenv').config({ processEnv: env, quiet: true });
   const secrets = Object.entries(env)
     .filter(([key, value]) => /(EMAIL|PASSWORD|TOKEN|SECRET)$/.test(key) && value)
     .map(([, value]) => value);
   const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1e8 });
   const hits = git('diff', '--cached', '--name-only', '-z').split('\0').filter(Boolean).filter((file) => {
     const diff = git('diff', '--cached', '--', file);
     return secrets.some((secret) => diff.includes(secret));
   });
   hits.forEach((file) => console.log(file));
   console.log(hits.length);
   '@ | node -
   ```

5. **Commit** with a short message in the imperative mood that says what changed, for example
   "Add employee search test". If `user.name` or `user.email` is not set, ask the user for the values;
   do not invent them.
6. **Push:** `git push origin HEAD`. If it is rejected because the remote has new commits, run
   `git pull --rebase`, then push again. On a conflict, stop and show the conflicting files. If sign-in
   fails, ask the user to sign in to GitHub; never ask for a password or token in the chat.
7. **Report** the branch, the commit hash, the files included and whether the push succeeded.

Do not run tests as part of this skill: they can create real data.
