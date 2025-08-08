export default function ListItem({ items }) {
  const listItems = items.map((person) => <li>{person}</li>);

  return <ul>{listItems}</ul>;
}
