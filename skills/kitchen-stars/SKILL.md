---
name: kitchen-stars
description: 'Use when asked for first-pass PASS rate, escapes after merge or time from brief to PASS, or when the user says "kitchen stars", "how are we doing" or "kitchen metrics". Computes the measures the same way every time from GitHub data.'
---

# Stars

Three measures, computed from GitHub data on request. These are definitions only.

## Terms

- **Verdict.** A PR comment that meets all of these:
  - its author is the login the verifier posts from (`login`; through T3 Code on mac01 this is `acedergren`)
  - it has the unquoted `Verdict:` and `Verifier:` lines from [kitchen-pass](../kitchen-pass/SKILL.md)
  - its T3 header (`> 🤖 **<model> responding on behalf of <login>**`) names a model from the same family as `Verifier:`
  - the `Verifier:` family differs from every `Built-by:` family in the PR body and commit messages

  A builder that quotes or relays a verdict fails these tests. `PASS+NOTES` counts as PASS. PRs from before this format have no verdicts and drop out of the measures.
- **First head.** The head SHA named by the PR's first verdict.
- **Brief.** The issue the PR closes, or the PR body when no issue is linked.

## Collecting the data

GitHub search returns at most 1,000 results per query. Keep each window under that, for example one calendar month. Page every list to the end. `gh api --paginate` follows REST pages, and for GraphQL it follows `pageInfo.endCursor` into `$endCursor`.

```bash
repo=acedergren/ac-ci
gh api graphql --paginate -f q="repo:$repo is:pr is:merged merged:2026-12-01..2026-12-31" -f query='
  query($q:String!,$endCursor:String){search(query:$q,type:ISSUE,first:100,after:$endCursor){
    pageInfo{hasNextPage endCursor}
    nodes{... on PullRequest{number title body createdAt mergedAt headRefOid}}}}' \
  --jq '.data.search.nodes[]' > prs.jsonl
```

For each PR `n`, list its verdicts in time order with every comment and commit page:

```bash
text=$( { gh api "repos/$repo/pulls/$n" --jq .body
          gh api --paginate "repos/$repo/pulls/$n/commits?per_page=100" --jq '.[].commit.message'; } )
gh api --paginate "repos/$repo/issues/$n/comments?per_page=100" \
  | jq -s --arg login acedergren --arg built "$text" -f verdicts.jq
```

`verdicts.jq`:

```jq
def family: ascii_downcase
  | if test("astra|sol|terra|luna|gpt") then "openai"
    elif test("opus|sonnet|fable|haiku|claude") then "anthropic"
    elif test("neon|gemini") then "google"
    elif test("grok") then "xai"
    else "unknown" end;
([$built | split("\n")[] | capture("^Built-by: (?<m>.+)").m | family]) as $builders
| [ add[]
    | select(.user.login == $login)
    | (.body | split("\n")) as $lines
    | { at: .created_at,
        poster: (first($lines[] | capture("^> 🤖 \\*\\*(?<m>.+) responding on behalf of ").m) // ""),
        verdict: (first($lines[] | capture("^Verdict: (?<v>PASS\\+NOTES|PASS|FAIL) (?<sha>[0-9a-f]{40})$")) // null),
        verifier: (first($lines[] | capture("^Verifier: (?<m>\\S+)").m) // "") }
    | select(.verdict != null and ($builders | length) > 0)
    | select((.verifier | family) as $f | $f != "unknown" and $f == (.poster | family) and ($builders | index($f) | not))
    | { at, verdict: .verdict.v, sha: .verdict.sha, verifier } ]
| sort_by(.at)
```

## First-pass PASS rate

Merged PRs whose first verdict is PASS and names the head that merged (`headRefOid`) or covers it as the [same patch](../kitchen-pass/SKILL.md#same-patch), divided by merged PRs with at least one verdict, over the window. A fix pushed after the first tasting makes the PR a miss.

## Escapes after merge

A merged PR escapes when, within 14 days of its merge, another merged PR reverts it or names it as the cause of a fix or regression (`Revert`, `Fixes #<n>` or a link to the PR in its title or body). Count escapes per 100 merged PRs. Use the same paginated search with a window that ends 14 days after the measured window, and match each PR's `title` and `body` against the PR numbers merged in the 14 days before it.

## Time from brief to PASS

Hours from the brief's start to the `at` of the first PASS verdict on the PR. The start is the earliest `createdAt` among all issues the PR closes, or the PR's own `createdAt` when it closes none. Read every page of closing issues:

```bash
gh api graphql --paginate --slurp -F n=<n> -f query='query($n:Int!,$endCursor:String){repository(owner:"acedergren",name:"ac-ci"){pullRequest(number:$n){createdAt closingIssuesReferences(first:100,after:$endCursor){pageInfo{hasNextPage endCursor} nodes{createdAt}}}}}' \
  | jq -r '[.[].data.repository.pullRequest] | ([.[].closingIssuesReferences.nodes[].createdAt] | min) // .[0].createdAt'
```

Report the median and the 90th percentile.

Checks on a head come from `gh api --paginate "repos/$repo/commits/<sha>/check-runs?per_page=100"` when a measure needs green required checks.

## When to Use

Load this skill when the user asks how the kitchen performs. Do NOT load this skill when judging a single PR; use kitchen-pass.

## Arguments

`<repo>` and an optional date range.

## Anti-Patterns

- NEVER estimate a metric without the GitHub data behind it.

## pstack

- `/principle-explain-the-number` before you report or act on a measure.
- `/benchmark-checklist` when comparing two windows.
