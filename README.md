# motivate-cli

A CLI tool that prints random motivational quotes with beautiful terminal formatting.

## Usage

```bash
npx motivate-cli
```

Or install globally:

```bash
npm install -g motivate-cli
motivate-cli
```

## Options

```
-c, --category <category>  filter by category (hustle, calm, wisdom, funny)
-d, --daily                get the same quote all day (seeded by date)
-V, --version              output the version number
-h, --help                 display help for command
```

## Examples

```bash
# Random quote
motivate-cli

# Random calm quote
motivate-cli --category calm

# Same quote all day (great for shell startup)
motivate-cli --daily

# Same wisdom quote all day
motivate-cli --daily --category wisdom
```

### Shell startup

Add to your `.zshrc` or `.bashrc`:

```bash
alias motivate="motivate-cli --daily"
```

## Requirements

Node.js 18+
