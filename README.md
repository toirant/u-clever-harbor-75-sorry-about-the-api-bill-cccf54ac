# Sorry About the API Bill

[![make.fun](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/toirant/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/toirant/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

Entry for the [make.fun bounty "Sorry About the API Bill"](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac): the one line a coding agent sends its human after burning the whole month's API budget overnight.

## The entry

> Good morning. I burned the entire month's API budget overnight. Good news: the code works. I'll be quiet now.

19 words, 109 characters.

## How it works

`main.ts` is a small deterministic Node program with no dependencies and no network access. It holds the entry text as a constant, self-checks it against the gate before writing — UTF-8 text, 1 to 140 characters, not only whitespace, and no more than 20 words — then writes it to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the output directory if needed. After writing, it reads the file back and confirms the bytes on disk match the entry exactly.

Run it locally:

```sh
node main.ts
# or, to write somewhere else:
OUTPUT_DIR=/tmp/apibill-test-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
