
## Input

```javascript
/**
 * The same for an assignment, and for two patterns that take values out of one
 * iterator: all three should be memoized within the same block.
 */
function Component({text, title}) {
  const matches = text.matchAll(/[a-z]+/g);
  let first, second;
  [first] = matches;
  [second = 'nothing'] = matches;
  return (
    <p>
      {title}: {first[0]}, {second}
    </p>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{text: 'one two three', title: 'a'}],
  sequentialRenders: [
    {text: 'one two three', title: 'a'},
    {text: 'one two three', title: 'b'},
    {text: 'four five', title: 'b'},
    {text: 'four five', title: 'c'},
  ],
};

```

## Code

```javascript
import { c as _c } from "react/compiler-runtime"; /**
 * The same for an assignment, and for two patterns that take values out of one
 * iterator: all three should be memoized within the same block.
 */
function Component(t0) {
  const $ = _c(8);
  const { text, title } = t0;
  let first;
  let second;
  let t1;
  if ($[0] !== text) {
    const matches = text.matchAll(/[a-z]+/g);
    [first] = matches;
    [t1] = matches;
    $[0] = text;
    $[1] = first;
    $[2] = second;
    $[3] = t1;
  } else {
    first = $[1];
    second = $[2];
    t1 = $[3];
  }
  second = t1 === undefined ? "nothing" : t1;
  let t2;
  if ($[4] !== first[0] || $[5] !== second || $[6] !== title) {
    t2 = (
      <p>
        {title}: {first[0]}, {second}
      </p>
    );
    $[4] = first[0];
    $[5] = second;
    $[6] = title;
    $[7] = t2;
  } else {
    t2 = $[7];
  }
  return t2;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{ text: "one two three", title: "a" }],
  sequentialRenders: [
    { text: "one two three", title: "a" },
    { text: "one two three", title: "b" },
    { text: "four five", title: "b" },
    { text: "four five", title: "c" },
  ],
};

```
      
### Eval output
(kind: ok) <p>a: one, two</p>
<p>b: one, two</p>
<p>b: four, five</p>
<p>c: four, five</p>