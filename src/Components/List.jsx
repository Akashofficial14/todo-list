import React, { useContext } from "react";
import { MyStore } from "../ContextApi/Context";

const List = ({ val }) => {
  let { taskData, setTaskData ,setEditedId } = useContext(MyStore);
  var handleDelete = () => {
    let filteredArr = taskData.filter((elem) => elem.id !== val.id);
    //local storage me data update karna padega or ui me update karne ke liye set function me bhi update karna padega
    localStorage.setItem("formData", JSON.stringify(filteredArr));
    setTaskData(filteredArr);
  };
  var handleUpdate=()=>{
    var findedObject=taskData.find((elem)=>(elem.id===val.id))
   setEditedId(findedObject.id)
  }
  return (
    <div className="flex flex-col gap-2 m-2">
      <div style={{backgroundColor:'#413D38'}} className="h-10 w-full p-10 flex justify-between items-center rounded-xl ">
        <h1 className="text-xl text-semibold">{val.task}</h1>
        <div className="btn flex gap-5">
          <button
          onClick={handleUpdate}
           className="p-3 bg-green-400 rounded-lg border-0">
            Update
          </button>
          <button
            onClick={handleDelete}
            className="p-3 bg-red-400 rounded-lg border-0"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default List;
