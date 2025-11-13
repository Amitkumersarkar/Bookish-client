import React from "react";

const Home = () => {
    return (
        <div className="w-full min-h-[calc(100vh-60px)] px-5 py-8">
            {/*  Form Section  */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                <div className="flex flex-col gap-1">
                    <label className="font-medium text-sm">Book Name</label>
                    <input
                        type="text"
                        placeholder="Enter book name"
                        className="input input-bordered h-10 text-center"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-medium text-sm">Book Title</label>
                    <input
                        type="text"
                        placeholder="Enter book title"
                        className="input input-bordered h-10 text-center"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-medium text-sm">Author Name</label>
                    <input
                        type="text"
                        placeholder="Enter author name"
                        className="input input-bordered h-10 text-center"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-medium text-sm">Selling Price</label>
                    <input
                        type="number"
                        placeholder="Enter price"
                        className="input input-bordered h-10 text-center"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-medium text-sm">Published Date</label>
                    <input
                        type="date"
                        className="input input-bordered h-10 text-center"
                    />
                </div>
            </div>

            {/*  Submit Button */}
            <div className="flex justify-center mt-8">
                <button className="btn btn-primary px-8">Add Book</button>
            </div>

            {/*  Table Section  */}
            <div className="w-full mt-10 overflow-x-auto">
                <table className="table w-full border border-gray-200">
                    <thead className="bg-gray-100">
                        <tr className="text-left text-sm font-semibold text-gray-600">
                            <th className="py-3 px-4">Book Name</th>
                            <th className="py-3 px-4">Book Title</th>
                            <th className="py-3 px-4">Author Name</th>
                            <th className="py-3 px-4">Selling Price</th>
                            <th className="py-3 px-4">Published Date</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200 text-sm">
                        <tr>
                            <td className="py-2 px-4">Atomic Habits</td>
                            <td className="py-2 px-4">Habits That Change Life</td>
                            <td className="py-2 px-4">James Clear</td>
                            <td className="py-2 px-4">$15</td>
                            <td className="py-2 px-4">2023-01-12</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Home;
