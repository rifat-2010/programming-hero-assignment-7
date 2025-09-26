import { use, useState } from "react";
import { toast } from "react-toastify";

const MainSection = ({
  fetchPromise,
  handleResolvedCount,
  setInProgressCount,
}) => {
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  const [resolvedData, setResolvedData] = useState([]); // right side
  const [completedData, setCompletedData] = useState([]);

  const handleCompleteTask = (code) => {
    toast('Completed');
    handleResolvedCount();
    const selected = resolvedData.find((cart) => cart.code === code);
    if (!selected) return;

    // resolvedData side থেকে remove করা
    setResolvedData(resolvedData.filter((cart) => cart.code !== code));

    // completedData side এ add করা
    setCompletedData((prev) => [...prev, selected]);
  };
  // ---------------------------------------------------------------------------------
  const handleRemoveCart = (code) => {
    setInProgressCount((prevCount) => prevCount + 1);
    // Alert show
    toast("In Progress");

    const selected = data.find((cart) => cart.code === code);
    if (!selected) return;
    // left side for remove
    setData(data.filter((cart) => cart.code !== code));
   // right side for add
    setResolvedData((prev) => [...prev, selected]);
  };

  return (
    <div className="mb-[80px] md:mx-20">
      <div className="flex justify-between w-full mb-10 md:mb-0">
        <h2 className="font-bold text-[24px]">Customer Tickets</h2>
        <h2 className="font-bold text-[24px] mr-12">Task Status</h2>
      </div>

      <div className="w-fit md:w-full flex md:flex-row flex-col gap-3">
        {/* Left side content*/}
        <div className="w-9/12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.map((item) => (
            <div
              className="w-fit cursor-pointer"
              key={item.code}
              onClick={() => handleRemoveCart(item.code)}
            >
              <div className="h-auto md:h-full flex flex-col justify-center items-start gap-5 md:gap-[10px] px-10 py-10 md:p-4 rounded-[4px] shadow-lg bg-white">
                <div className="flex justify-between w-full">
                  {/* cart's title */}
                  <h4 className="font-medium text-[18px]">{item.title}</h4>
                  {/* cart's button */}
                  {item.button === "Open" ? (
                    <button className="md:w-22 w-25 h-10 md:h-8 flex justify-center items-center gap-[10px] rounded-full bg-[#B9F8CF]">
                      <i className="fa-solid fa-circle text-green-500"></i> Open
                    </button>
                  ) : (
                    item.button === "In-progress" && (
                      <button className="w-40 md:w-38 h-15 md:h-8 flex justify-center items-center gap-[10px] rounded-full bg-[#f8f3b9]">
                        <i className="fa-solid fa-circle text-yellow-500"></i>{" "}
                        In-progress
                      </button>
                    )
                  )}
                </div>
                {/* cart's description */}
                <p className="text-[#627382]">{item.description}</p>
                <div className="flex justify-between w-full">
                  <div className="flex gap-auto md:gap-5">
                    {/* cart's code */}
                    <p className="text-[#627382]">{item.code}</p>
                    {/* cart's conditoin check */}
                    {item.condition === "HIGH PRIORITY" ? (
                      <p className="text-[#f83044] font-bold">
                        {item.condition}
                      </p>
                    ) : item.condition === "MEDIUM PRIORITY" ? (
                      <p className="text-yellow-500 font-bold">
                        {item.condition}
                      </p>
                    ) : (
                      item.condition === "LOW PRIORITY" && (
                        <p className="text-green-500 font-bold">
                          {item.condition}
                        </p>
                      )
                    )}
                  </div>
                  <div className="flex gap-auto md:gap-5">
                    {/* every people's name */}
                    <p className="text-[#627382]">{item.name}</p>
                    {/* cart's date */}
                    <p className="text-[#627382]">
                      <i className="fa-solid fa-calendar-days"></i> {item.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right side content*/}
        <div className="md:w-3/12 mx-7 p-3 rounded-md shadow bg-white mb-5">
          <div className="flex flex-col gap-3 ">
            {resolvedData.length === 0 ? (
              <div className="p-15 flex justify-center items-center rounded-md shadow bg-white">
                <p className="text-[#627382] text-center font-bold">
                  Select a ticket to add to Task Status!!!
                </p>
              </div>
            ) : (
              resolvedData.map((task) => (
                <div
                  key={task.code}
                  className="flex flex-col gap-1 p-3 rounded-md shadow bg-white "
                >
                  <h1 className="font-medium text-[20px] text-center">
                    {task.title}
                  </h1>
                  <button
                    onClick={() => handleCompleteTask(task.code)}
                    className="btn w-full bg-green-500 text-white"
                  >
                    Complete
                  </button>
                </div>
              ))
            )}
             
          </div>
          
          <h2 className="font-bold text-[24px] text-center mt-10 p-3 rounded-md shadow bg-white">
            Resolved Task
          </h2>
          <hr />

          <div className="flex flex-col gap-3 mt-3">
            {completedData.length === 0 ? (
              <div className="p-15 flex justify-center items-center rounded-md shadow bg-white">
                <p className="text-[#627382] text-center font-bold">
                  No resolved tasks yet!!!
                </p>
              </div>
            ) : (
              completedData.map((task) => (
                <div
                  key={task.code}
                  className="flex flex-col gap-1 p-3 rounded-md shadow bg-white "
                >
                  <h1 className="font-medium text-[20px] text-center">
                    {task.title}
                  </h1>
                  <p className="text-center text-green-500 font-bold">
                    Completed
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
// -------

export default MainSection;
