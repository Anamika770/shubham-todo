import { List } from "./List";

export default function AllLists({ list, setList, status }) {
  const deletefunc = (id) => {
    if (window.confirm("Are you sure?")) {
      const updatedList = list.filter((item) => item.id !== id);
      setList(updatedList);
      localStorage.setItem("list", JSON.stringify(updatedList));
    }
  };

  const delFunc = (id, status) => {
    const updatedList = list.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    setList(updatedList);
    localStorage.setItem("list", JSON.stringify(updatedList));
  };

  return (
    <div className="h-[500px] p-1 flex flex-col space-y-5 overflow-y-scroll bg-white px-2">
      {list
        ?.filter((item) => item.status === status)
        .map((listItem) => (
          <List
            list={listItem}
            key={listItem.id}
            status={status}
            deletefunc={() => deletefunc(listItem.id)}
            delFunc={(status) => delFunc(listItem.id, status)}
          />
        ))}
    </div>
  );
}
