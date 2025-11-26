import { createContext, useState } from "react";
export const MyStore = createContext();
export const MyStoreProvider = ({ children }) => {
  const [taskData, setTaskData] = useState(
    () => JSON.parse(localStorage.getItem("formData")) || []
  );
  const [editedId, setEditedId] = useState(null)
  console.log(editedId) //jab update pe click hoga tab ye milegi
  console.log(taskData);
  return (
    <MyStore.Provider value={{ taskData, setTaskData ,editedId,setEditedId }}>
      {children}
    </MyStore.Provider>
  );
};
