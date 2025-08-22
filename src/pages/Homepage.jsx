import CreateIcon from "../components/CreateIcon";
import { useEffect } from "react";
import AllLists from "../components/AllLists";

export default function HomePage({ list, setList, status }) {

  return (
    <>
      <AllLists
        list={list}
        setList={setList}
        status={status}
      />
      <CreateIcon />
    </>
  );
}
