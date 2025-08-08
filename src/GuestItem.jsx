import { useState } from "react";
import { useGuests, GuestAction } from "./GuestProvider";
import { useTheme } from "./ThemeProvider";

export default function GuestItem({ guest, index }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentName, setCurrentName] = useState(guest.name);
  const { dispatch } = useGuests();
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <input
        type="checkbox"
        checked={guest.isDone}
        disabled={isEditing}
        onChange={(e) => {
          dispatch({
            type: GuestAction.COMPLETE,
            id: guest.id,
            isDone: e.target.checked,
          });
        }}
      />
      {guest.isBold ? (
        <p style={{ color: theme === "light" ? "black" : "red" }}>
          <b>{guest.name} </b>
        </p>
      ) : (
        <p style={{ color: theme === "light" ? "black" : "red" }}>
          {guest.name}{" "}
        </p>
      )}
      {isEditing ? (
        <>
          <input
            value={currentName}
            onChange={(e) => {
              setCurrentName(e.target.value);
            }}
          />
          <button
            onClick={() => {
              setIsEditing(false);
              dispatch({
                type: GuestAction.EDIT,
                id: guest.id,
                name: currentName,
              });
            }}
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Edit
          </button>
          {remove()}
          {moveUp()}
          {moveDown()}
          {adjustBold()}
          {changeTheme()}
        </>
      )}
    </div>
  );

  function remove() {
    return (
      <button
        onClick={() => {
          dispatch({
            type: GuestAction.REMOVE,
            id: guest.id,
          });
        }}
      >
        Remove
      </button>
    );
  }

  function moveUp() {
    return (
      <button
        onClick={() => {
          dispatch({
            type: GuestAction.ARRANGE,
            guest: guest,
            index: index - 1,
          });
        }}
      >
        Move up
      </button>
    );
  }

  function moveDown() {
    return (
      <button
        onClick={() => {
          dispatch({
            type: GuestAction.ARRANGE,
            guest: guest,
            index: index + 1,
          });
        }}
      >
        Move down
      </button>
    );
  }

  function adjustBold() {
    return (
      <button
        onClick={() => {
          dispatch({
            type: GuestAction.MAKEBOLD,
            id: guest.id,
            isBold: !guest.isBold,
          });
        }}
      >
        Adjust Bold
      </button>
    );
  }

  function changeTheme() {
    return <button onClick={toggleTheme}>Toggle Theme</button>;
  }
}
