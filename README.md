# python-cause

Keep the deepest frame and exception for each Python traceback in a chain.

**MIT · No dependencies · No API key**

## Try it

Download [index.html](index.html) with GitHub’s raw download button and open it locally. Drop a small text file or paste your own input. The browser shows the change in UTF-8 bytes. Token usage varies by model.

For the terminal, download [press.mjs](press.mjs) and use Node.js 22 or later.

```
node press.mjs --demo
node press.mjs input.txt
```

## python-cause example

```
Traceback (most recent call last):
  File "a", line 1
  File "b", line 3
ValueError: bad
```

Output

```
File "b", line 3
ValueError: bad
```


## Limits and testing

Use small UTF-8 files. The browser file picker accepts 500 KB. Inputs are read in memory. Text matching is heuristic and may miss multiline syntax or unusual formats. Empty output can mean no matches. Inspect the original before acting. These tools can retain private data and are unsuitable for guaranteed anonymization.

Run `node --test test.mjs` from a checkout. Please include a minimal synthetic example and expected result with bug reports. Independent community project.
