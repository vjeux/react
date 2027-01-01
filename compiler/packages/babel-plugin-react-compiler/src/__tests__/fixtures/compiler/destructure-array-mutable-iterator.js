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
