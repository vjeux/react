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
