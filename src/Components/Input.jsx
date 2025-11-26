import React, { useContext, useEffect, useState } from "react";
import { MyStore } from "../ContextApi/Context";
import { nanoid } from "nanoid";
const Input = () => {
  const [inpValue, setInpValue] = useState("");
  let { taskData, setTaskData, editedId, setEditedId } = useContext(MyStore);
  //   React me:
// Jab bhi setInpValue() chalta hai → component dobara render hota hai.
// Render hone par ye if(editedId) phir chalega.
// Aur phir setInpValue() phir chalega...
// Aur phir render...
// Aur phir setInpValue()...
// Issi ko infinite loop bolte hain — React bol deta hai:
// 👉 Too many re-renders
  useEffect(() => {
    if (editedId) {
      var findedObject = taskData.find((elem) => elem.id === editedId);
      // console.log("ye chal rha ya nhi",findedObject)
      if (findedObject) {
        setInpValue(findedObject.task);
      }
    }
  }, [editedId]); //jab bhi editedId me change ho tab hi setInpValue me update ho otherwise na ho ye 1 hi baar chalega..

  var handleSubmit = (e) => {

  if(editedId){
     var findedObject = taskData.find((elem) => elem.id === editedId);
     findedObject.task=inpValue
     var updatedArr=[...taskData]
     localStorage.setItem("formData",JSON.stringify(updatedArr))
     setTaskData(updatedArr)
    return //ye isilye diya hai ki dobara add na ho aage ka code na chale...
  }

    e.preventDefault();
    const upArr = [...taskData, { id: nanoid(), task: inpValue }];
    localStorage.setItem("formData", JSON.stringify(upArr));
    setTaskData(upArr);
     setInpValue("");
  };

  return (
    <form action="" onSubmit={handleSubmit} className="flex gap-3">
      <input
        className="text-2xl h-10 bg-white text-black rounded-lg p-6 "
        onChange={(e) => {
          setInpValue(e.target.value);
        }}
        value={inpValue}
        type="text"
        required
        placeholder="Enter Your Task"
      />
      <button
        className="text-2xl h-12 bg-yellow-500 text-black rounded-lg px-6 cursor-pointer "
        type="submit"
      >
        Add
      </button>
    </form>
  );
};

export default Input;
