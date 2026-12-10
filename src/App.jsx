import "./App.css";
import Button from './components/Button'

function App() {


  const onClickEvent = () => {
    console.log("called");
  };

  return (
    <>
      <Button type="button" onClick={onClickEvent} children="Dashboard" />
      <Button type="button" onClick={onClickEvent} children="Kursi" />
      <Button type="button" onClick={onClickEvent} children="Grupi" />
      <Button type="button" onClick={onClickEvent} children="Njerezit" />
    </>
  );
}

export default App;
