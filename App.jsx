import Header from "../Component/Header";
import Entry from "../Component/Entry";
import data from "../../data";
export default function App() {
  const EntryElement = data.map((entry) => {
    return (
      <Entry
        img={entry.img}
        title={entry.title}
        country={entry.country}
        googleMapsLink={entry.googleMapsLink}
        date={entry.date}
        text={entry.text}
      />
    );
  });
  return (
    <>
      <Header />
      {EntryElement}
    </>
  );
}
