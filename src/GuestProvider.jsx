import { createContext, useReducer, useState, useContext } from "react";

export const GuestAction = {
  ADDED: "ADDED",
  REMOVE: "REMOVE",
  ARRANGE: "ARRANGE",
  MAKEBOLD: "MAKEBOLD",
  EDIT: "EDIT",
  COMPLETE: "COMPLETE",
};

export const GuestsContext = createContext();

export function GuestProvider({ children }) {
  const [guests, dispatch] = useReducer(guestReducer, []);

  return <GuestsContext value={{ guests, dispatch }}>{children}</GuestsContext>;

  function guestReducer(guests, action) {
    console.log("Action: ", action);
    switch (action.type) {
      case GuestAction.ADDED: {
        return [...guests, action.guest];
      }
      case GuestAction.REMOVE: {
        return guests.filter((e) => e.id !== action.id);
      }
      case GuestAction.ARRANGE: {
        const newGuests = guests.filter((e) => e.id !== action.guest.id);
        return [
          ...newGuests.slice(0, action.index),
          action.guest,
          ...newGuests.slice(action.index),
        ];
      }
      case GuestAction.MAKEBOLD: {
        return guests.map((e) => {
          if (e.id !== action.id) {
            return e;
          } else {
            return {
              ...e,
              isBold: !e.isBold,
            };
          }
        });
      }
      case GuestAction.EDIT: {
        return guests.map((e) => {
          if (e.id === action.id) {
            return {
              ...e,
              name: action.name,
            };
          } else {
            return e;
          }
        });
      }
      case GuestAction.COMPLETE: {
        return guests.map((e) => {
          if (e.id === action.id) {
            return {
              ...e,
              isDone: action.isDone,
            };
          } else {
            return e;
          }
        });
      }
      default: {
        break;
      }
    }
  }
}

export function useGuests() {
  return useContext(GuestsContext);
}
