
const Navbar = () => {

    return (
        <div className="navbar bg-base-100 shadow-sm px-6">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl font-semibold">📚 Bookish</a>
            </div>

            <div className="flex-1 justify-center hidden md:flex">
                <ul className="menu menu-horizontal px-1 gap-6">
                    <li><a>Home</a></li>
                    <li><a>About</a></li>
                    <li><a>Books</a></li>
                </ul>
            </div>

            <div className="flex-none flex items-center gap-3">
                <input
                    type="text"
                    placeholder="Search books..."
                    className="input input-bordered input-sm w-32 md:w-48"
                />

                {/* User Avatar Dropdown */}
                <div className="dropdown dropdown-end">
                    <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                alt="User avatar"
                            />
                        </div>
                    </label>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 z-[1 px] p-2 shadow bg-base-100 rounded-box w-52"
                    >
                        <li><a>Profile</a></li>
                        <li><a>Settings</a></li>
                        <li><a>Logout</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
