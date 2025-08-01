import { Head, Link } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";

export default function Index({ auth, posts }) {
    return (
        <Layout
            user={auth?.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Blog Posts
                </h2>
            }
        >
            <Head title="Blog Posts" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {posts.data.map((post) => (
                                    <article
                                        key={post.id}
                                        className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                                    >
                                        {post.featured_image && (
                                            <img
                                                src={`/storage/${post.featured_image}`}
                                                alt={post.title}
                                                className="w-full h-48 object-cover"
                                            />
                                        )}
                                        <div className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-semibold">
                                                    <Link
                                                        href={route(
                                                            "posts.show",
                                                            post.slug
                                                        )}
                                                        className="hover:text-indigo-600"
                                                    >
                                                        {post.title}
                                                    </Link>
                                                </h3>
                                                <span className="text-xs text-gray-500">
                                                    {new Date(
                                                        post.published_at
                                                    ).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 mb-4 line-clamp-3">
                                                {post.excerpt ??
                                                    post.content.substring(
                                                        0,
                                                        150
                                                    )}
                                                ...
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-500">
                                                    By {post.user.name}
                                                </span>
                                                <Link
                                                    href={route(
                                                        "posts.show",
                                                        post.slug
                                                    )}
                                                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                                                >
                                                    Read More →
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* {posts.links && (
                                <div className="mt-6">{posts.links}</div>
                            )} */}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
