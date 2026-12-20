# vibecheck

Safety check for AI-generated code changes: secrets, broken imports, debug leftovers, risky file changes. Plain English output.

## Install

```bash
npm install -g git+https://github.com/23wl/vibecheck.git
# or
npx github:23wl/vibecheck
```

Or clone and link:
```bash
git clone https://github.com/23wl/vibecheck.git && cd vibecheck && npm link
```

## Usage

```bash
vibecheck            # check working tree changes
vibecheck --staged   # check staged changes
```

## License

MIT
