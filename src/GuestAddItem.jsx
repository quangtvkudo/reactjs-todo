import { useState } from "react";
import { useGuests, GuestAction } from "./GuestProvider";

let nextId = 0;

export default function GuestAddItem() {
  const [name, setName] = useState("");
  const { dispatch } = useGuests();

  function handleAddingNewGuest() {
    dispatch({
      type: GuestAction.ADDED,
      guest: {
        id: nextId++,
        name: name,
      },
    });
    setName("");
  }

  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={handleAddingNewGuest}>Add</button>
    </>
  );
}
