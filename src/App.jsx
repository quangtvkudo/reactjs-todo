import { GuestProvider } from "./GuestProvider";
import GuestAddItem from "./GuestAddItem";
import GuestList from "./GuestList";
import { ThemeProvider } from "./ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <GuestProvider>
        <h1>Todo lists:</h1>
        <GuestAddItem />
        <GuestList />
      </GuestProvider>
    </ThemeProvider>
  );
}

export default App;
