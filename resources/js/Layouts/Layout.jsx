import { Link } from "@inertiajs/react";
import NavLink from "@/Components/NavLink";

export default function Layout({ user, header, children }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="shrink-0 flex items-center">
                                <Link href="/">
                                    <h1 className="text-xl font-bold">
                                        Blog App
                                    </h1>
                                </Link>
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center sm:ml-6">
                            {user ? (
                                <div className="ml-3 relative">
                                    <div className="flex space-x-4">
                                        <NavLink
                                            href={route("home")}
                                            active={route().current("home")}
                                        >
                                            Home
                                        </NavLink>
                                        {user.is_admin && (
                                            <NavLink
                                                href={route(
                                                    "admin.posts.index"
                                                )}
                                                active={route().current(
                                                    "admin.posts.*"
                                                )}
                                            >
                                                Admin
                                            </NavLink>
                                        )}
                                        <NavLink
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                        >
                                            Logout
                                        </NavLink>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex space-x-4">
                                    <NavLink
                                        href={route("login")}
                                        active={route().current("login")}
                                    >
                                        Login
                                    </NavLink>
                                    <NavLink
                                        href={route("register")}
                                        active={route().current("register")}
                                    >
                                        Register
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="bg-white shadow">
                    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
