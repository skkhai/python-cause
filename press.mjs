const tools = [
  {
    ...{
      id: 'python-cause',
      desc: 'Keep the deepest frame and exception for each Python traceback in a chain.',
      input:
        'Traceback (most recent call last):\n  File "a", line 1\n  File "b", line 3\nValueError: bad',
      group: 'Diagnostics',
    },
    fn: (s) =>
      s
        .split(/^Traceback \(most recent call last\):$/m)
        .slice(1)
        .map((x) =>
          [
            x
              .match(/^ +File .+$/gm)
              ?.at(-1)
              ?.trim(),
            x.match(
              /^[\w.]+(?:Error|Exception|Exit|Interrupt)(?::.*)?$/m,
            )?.[0] || x.trim().split('\n').at(-1),
          ]
            .filter(Boolean)
            .join('\n'),
        )
        .join('\n→\n'),
  },
]

import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
export { tools }
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  try {
    const args = process.argv.slice(2)
    if (args[0] === '--list' || args[0] === '--help') {
      console.log(tools.map((t) => t.id + '  ' + t.desc).join('\n'))
    } else {
      const names =
        tools.length === 1 ? [tools[0].id] : (args.shift() || '').split(',')
      const chain = names.map((n) => tools.find((t) => t.id === n))
      if (chain.includes(undefined) || args.length > 1)
        throw Error('Check arguments with --list')
      let text =
        args[0] === '--demo'
          ? chain[0].input
          : readFileSync(!args.length || args[0] === '-' ? 0 : args[0], 'utf8')
      for (const tool of chain) text = tool.fn(text.replaceAll('\r\n', '\n'))
      process.stdout.write(text + (text.endsWith('\n') || !text ? '' : '\n'))
    }
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
}
