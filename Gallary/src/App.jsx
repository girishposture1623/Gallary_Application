import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./component/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`,
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getdata();
    },
    [index],
  );

  let userPrint = <h2 className="text-gray-400 text-xs absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2">loading...</h2>;
  if (userData.length > 0) {
    userPrint = userData.map((elm, ind) => {
      return (
        <div key={ind}>
         <Card elm={elm}/>
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      <div className="flex flex-wrap gap-2 h-[82%">{userPrint}</div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([])
            }
          }}
          className="bg-amber-300 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          prev
        </button>
        <h4>{index }</h4>
        <button
          onClick={() => {
            setIndex(index + 1);
            setUserData([])
            console.log("click next");
          }}
          className="bg-amber-300 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
