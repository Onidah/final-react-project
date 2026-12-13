import "./App.css";
import Button from "./components/Button";

function App() {
  const onClickEvent = () => {
    console.log("called");
  };

  return (
    <div className="min-h-screen w-full bg-[linear-gradient(115deg,#eceafa_0%,#f2eefc_52%,#f6edf9_100%)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" onClick={onClickEvent} children="Dashboard" />
        <Button type="button" onClick={onClickEvent} children="Kursi" />
        <Button type="button" onClick={onClickEvent} children="Grupi" />
        <Button type="button" onClick={onClickEvent} children="Njerezit" />
      </div>
    </div>
  );
}

export default App;