export default function RecentSearch({ recentHistory, setRecentHistory, setSelectedHistory }) {

  const clearHistory = () => {
    localStorage.removeItem("history"); // only remove search history
    setRecentHistory([]); // clear state
    setSelectedHistory(""); // also clear selected
  };

  return (
    <div className="col-span-1 dark:bg-zinc-800 bg-red-100 pt-3">
      <h1 className="text-2xl font-medium dark:text-white text-zinc-800 flex text-center justify-center">
        <span>Recent Searches</span>
        <button onClick={clearHistory} className="cursor-pointer ml-1.5 mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed">
            <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
          </svg>
        </button>
      </h1>

      <ul className="text-left overflow-auto mt-2">
        {recentHistory && recentHistory.map((item, index) => (
          <li
            key={index}
            onClick={() => setSelectedHistory(item)}
            className="p-1 px-5 truncate dark:text-zinc-400 text-zinc-700 cursor-pointer dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
