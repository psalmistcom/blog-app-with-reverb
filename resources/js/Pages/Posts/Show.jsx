import { Head, Link, usePage } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import { useState, useEffect } from "react";

export default function Show({ auth, post }) {
    const { props } = usePage();
    const [comments, setComments] = useState(post.comments);
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        window.Echo.channel(`post.${post.id}`).listen(
            "CommentCreated",
            (data) => {
                setComments((prev) => [...prev, data.comment]);
            }
        );

        return () => {
            window.Echo.leaveChannel(`post.${post.id}`);
        };
    }, [post.id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newComment.trim()) {
            setNewComment("");
            // The form submission will be handled by Inertia
        }
    };

    return (
        <Layout
            user={auth?.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    {post.title}
                </h2>
            }
        >
            <Head title={post.title} />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <article className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-8">
                        {post.featured_image && (
                            <img
                                src={`/storage/${post.featured_image}`}
                                alt={post.title}
                                className="w-full h-64 object-cover"
                            />
                        )}
                        <div className="p-6 bg-white border-b border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <h1 className="text-3xl font-bold">
                                    {post.title}
                                </h1>
                                {auth?.user?.is_admin && (
                                    <Link
                                        href={route(
                                            "admin.posts.edit",
                                            post.id
                                        )}
                                        className="text-sm text-indigo-600 hover:text-indigo-900"
                                    >
                                        Edit Post
                                    </Link>
                                )}
                            </div>
                            <div className="text-gray-500 mb-4">
                                Posted by {post.user.name} on{" "}
                                {new Date(
                                    post.published_at
                                ).toLocaleDateString()}
                            </div>
                            <div
                                className="prose max-w-none"
                                dangerouslySetInnerHTML={{
                                    __html: post.content,
                                }}
                            />
                        </div>
                    </article>

                    <section className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <h2 className="text-xl font-semibold mb-4">
                                Comments ({comments.length})
                            </h2>

                            {auth?.user ? (
                                <form
                                    onSubmit={handleSubmit}
                                    action={route("comments.store", post.id)}
                                    method="POST"
                                    className="mb-6"
                                >
                                    <textarea
                                        name="content"
                                        value={newComment}
                                        onChange={(e) =>
                                            setNewComment(e.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        rows="3"
                                        placeholder="Write a comment..."
                                        required
                                    />
                                    <div className="mt-2">
                                        <button
                                            type="submit"
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        >
                                            Post Comment
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="mb-6">
                                    <Link
                                        href={route("login")}
                                        className="text-indigo-600 hover:text-indigo-900"
                                    >
                                        Log in to post a comment
                                    </Link>
                                </div>
                            )}

                            <div className="space-y-4">
                                {comments.map((comment) => (
                                    <div
                                        key={comment.id}
                                        className="border-b border-gray-200 pb-4 last:border-0 last:pb-0"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="font-medium">
                                                {comment.user.name}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {new Date(
                                                    comment.created_at
                                                ).toLocaleString()}
                                            </div>
                                        </div>
                                        <div className="mt-1 text-gray-700">
                                            {comment.content}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </Layout>
    );
}
