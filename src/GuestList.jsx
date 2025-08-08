import { useGuests } from "./GuestProvider";
import GuestItem from "./GuestItem";

export default function GuestList() {
  const { guests } = useGuests();
  return (
    <ul>
      {guests.map((guest, index) => (
        <li key={guest.id}>
          <GuestItem guest={guest} index={index} />
        </li>
      ))}
    </ul>
  );
}
