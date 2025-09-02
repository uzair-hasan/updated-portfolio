"use client";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center fixed inset-0 bg-black bg-opacity-70">
      <div className="w-12 h-12 border-4 border-white border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  )
};

export default Spinner;
