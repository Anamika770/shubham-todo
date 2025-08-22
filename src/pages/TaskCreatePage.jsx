import dayjs from "dayjs";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TaskCreatePage({ list, setList }) {
  /*------------------variables--------------------*/
  const { listId } = useParams();
  const navigation = useNavigate();
  const [formData, setFormData] = useState({ name: "", date: "", keyword: "" });
  /*------------------------useEffect-----------------------*/
  
  useEffect(() => {
    if (listId) {
      const itemToEdit = list.find((item) => item.id == listId);

      //to display toEditItem in form when editing
      if (itemToEdit) {
        setFormData({
          name: itemToEdit.name,
          date: itemToEdit.date,
          keyword: itemToEdit.keyword,
        });
      }
    }
  }, [listId, list]);

  /*-------------------------functions-------------------------*/

  // validate present and future dates only
  const validateDate = (date) => {
    const currDate = dayjs().format("YYYY-MM-DD");
    return date >= currDate;
  };

  //handle formData when input value changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //---------------------handle create list----------------------

  const handleCreateList = () => {
    //destructuring values from formData
    const { name, date, keyword } = formData;

    //checking if all the feilds are filled
    if (!name || !date || !keyword) {
      alert("Please fill all details correctly");
      return;
    }

    if (!validateDate(date)) {
      alert("Invalid date. Enter present or future date.");
      return;
    }

    //creating new list
    const id = new Date().getTime();
    const newItem = {
      id,
      ...formData,
      currDate: dayjs().format("YYYY-MM-DD"),
      status: "show",
      notify: "N",
    };
    setList([...list, newItem]);
    localStorage.setItem("list", JSON.stringify([...list, newItem]));
    navigation("/");
  };

  //--------------------------handle editting-----------------------

  const handleEditList = () => {
    const { name, date, keyword } = formData;
    if (!name || !date || !keyword) {
      alert("Please fill all details correctly");
      return;
    }

    if (!validateDate(date)) {
      alert("Invalid date. Enter present or future date.");
      return;
    }
    // Edit mode: update existing item
    if (listId) {
      const updatedList = list.map((item) =>
        item.id == listId ? { ...item, ...formData } : item
      );

      setList(updatedList);
      localStorage.setItem("list", JSON.stringify(updatedList));
    }
    navigation("/");
  };
  /*---------------------return---------------------*/
  return (
    <div className="h-[500px] flex flex-col space-y-16 overflow-y-scroll bg-white px-4 py-12">
      <div className="flex flex-col space-y-3">
        <span className="text-xl">List Name :</span>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border-b-2 text-center focus:outline-none focus:border-blue-400"
          placeholder="Enter your list Here"
        />
      </div>

      <div className="flex justify-between">
        <div className="flex flex-col space-y-3">
          <span className="text-xl">For Date :</span>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-40 border-2 p-1 rounded-md"
          />
        </div>

        <div className="flex flex-col space-y-3">
          <span className="text-xl">Keyword :</span>
          <select
            name="keyword"
            value={formData.keyword}
            onChange={handleChange}
            className="w-fit border-2 p-1 px-2 rounded-md"
          >
            <option value="">--Select One--</option>
            <option value="Study">Study</option>
            <option value="fitness">fitness</option>
            <option value="Work">Work</option>
          </select>
        </div>
      </div>

      {listId ? (
        <button
          className="mx-auto w-fit p-2 text-xl font-semibold rounded-xl bg-blue-800 text-white mt-14 active:text-gray-600 active:bg-blue-950"
          onClick={handleEditList}
        >
          Edit
        </button>
      ) : (
        <button
          className="mx-auto w-fit p-2 text-xl font-semibold rounded-xl bg-blue-800 text-white mt-14 active:text-gray-600 active:bg-blue-950"
          onClick={handleCreateList}
        >
          Create
        </button>
      )}
    </div>
  );
}
