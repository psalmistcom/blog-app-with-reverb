import { Head, Link, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import { useEffect, useState } from "react";

export default function Show({ auth, post }) {
    const [comments, setComments] = useState(post.comments);
    const {
        data,
        setData,
        post: submitComment,
        processing,
    } = useForm({
        content: "",
    });

    // Real-time comments setup
    useEffect(() => {
        if (!window.Echo) {
            console.error("Echo not initialized");
            return;
        }

        const channel = window.Echo.channel(`post.${post.id}`).listen(
            "CommentCreated",
            ({ comment }) => {
                setComments((prev) => [comment, ...prev]);
            }
        );

        return () => {
            channel.stopListening("CommentCreated");
            window.Echo.leaveChannel(`post.${post.id}`);
        };
    }, [post.id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        submitComment(route("comments.store", post.id), {
            preserveScroll: true,
            onSuccess: () => setData("content", ""),
        });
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
                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <span>Posted by {post.user.name}</span>
                                <span className="mx-2">•</span>
                                <span>
                                    {new Date(
                                        post.published_at
                                    ).toLocaleDateString()}
                                </span>
                            </div>
                            <div
                                className="prose max-w-none"
                                dangerouslySetInnerHTML={{
                                    __html: post.content,
                                }}
                            />
                        </div>
                    </article>

                    <section className="mt-8">
                        <h3 className="text-xl font-semibold mb-4">Comments</h3>

                        <form onSubmit={handleSubmit} className="mb-6">
                            <textarea
                                value={data.content}
                                onChange={(e) =>
                                    setData("content", e.target.value)
                                }
                                className="w-full p-3 border rounded"
                                rows="3"
                                required
                            />
                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
                            >
                                {processing ? "Posting..." : "Post Comment"}
                            </button>
                        </form>

                        <div className="space-y-4">
                            {comments.map((comment) => (
                                <div key={comment.id} className="border-b pb-4">
                                    <div className="font-medium">
                                        {comment.user.name}
                                    </div>
                                    <p>{comment.content}</p>
                                    <div className="text-sm text-gray-500">
                                        {new Date(
                                            comment.created_at
                                        ).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </Layout>
    );
}
