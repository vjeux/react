
## Input

```javascript
/**
 * An array pattern takes its values out of an iterator, which changes it. So
 * `users.values()` should be memoized within the same block as the pattern, and
 * not by itself: the second render would get the next value otherwise.
 */
function Component({users, title}) {
  const [first] = users.values();
  return (
    <p>
      {title}: {first}
    </p>
  );
}

const USERS = new Map([
  [1, 'Ada'],
  [2, 'Grace'],
]);

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{users: USERS, title: 'a'}],
  sequentialRenders: [
    {users: USERS, title: 'a'},
    {users: USERS, title: 'b'},
    {users: USERS, title: 'c'},
  ],
};

```

## Code

```javascript
import { c as _c } from "react/compiler-runtime"; /**
 * An array pattern takes its values out of an iterator, which changes it. So
 * `users.values()` should be memoized within the same block as the pattern, and
 * not by itself: the second render would get the next value otherwise.
 */
function Component(t0) {
  const $ = _c(5);
  const { users, title } = t0;
  let first;
  if ($[0] !== users) {
    [first] = users.values();
    $[0] = users;
    $[1] = first;
  } else {
    first = $[1];
  }
  let t1;
  if ($[2] !== first || $[3] !== title) {
    t1 = (
      <p>
        {title}: {first}
      </p>
    );
    $[2] = first;
    $[3] = title;
    $[4] = t1;
  } else {
    t1 = $[4];
  }
  return t1;
}

const USERS = new Map([
  [1, "Ada"],
  [2, "Grace"],
]);

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{ users: USERS, title: "a" }],
  sequentialRenders: [
    { users: USERS, title: "a" },
    { users: USERS, title: "b" },
    { users: USERS, title: "c" },
  ],
};

```
      
### Eval output
(kind: ok) <p>a: Ada</p>
<p>b: Ada</p>
<p>c: Ada</p>