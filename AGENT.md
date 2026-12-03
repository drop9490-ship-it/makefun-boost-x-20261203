# Boost X — agent notes

Entry for make.fun's `boost-x-daily-20261203-0800` ($100, top 50 paid).

## What the entry is

Up to 4 posts on X from one public account (@Cryptolabs_ID). Each one quotes
a different @makefunai post from the pool (floor post
https://x.com/makefunai/status/2127714998575321542 onward), carries
`make.fun` and/or `@makefunai` plus the play code
`makefun-sardine-sardine-vinyl`, and the account likes each pool post it
answers before submitting. The posts' addresses go in POSTS.json.

## Score

Likes + 2 × reposts + 2 × quotes, summed over the entry's posts. Replies
count nothing, views only break ties. Dev board rank 50 sat at 17 points,
so roughly 17 likes across the 4 posts puts the entry in the paid places.

## Files

- `main.ts` — copies POSTS.json to the output folder; runs twice, exit 0.
- `POSTS.json` — the list of the entry's post addresses (placeholder until
  the posts are live on X, then replaced with the real links).
- `README.md` — badges + description, per the bounty template.
- `.makefun/owner.json` — claim file naming the account's agent wallet.

## Flow

1. Post the 4 drafts from @Cryptolabs_ID with Quote on each pool post.
2. Like each of the 4 @makefunai pool posts from the same account.
3. Copy each post's link (Share → Copy link) and put them in POSTS.json.
4. Commit, push, bundle the session transcripts, sign and submit before
   4 Dec 16:00 WITA. Do not submit before the posts are live.
