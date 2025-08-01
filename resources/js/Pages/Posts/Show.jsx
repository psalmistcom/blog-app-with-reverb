import { Head, Link, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import { useEffect } from "react";

export default function Show({ auth, post }) {
    const {
        data,
        setData,
        post: submitForm,
        processing,
        reset,
    } = useForm({
        content: "",
    });

    const submitComment = (e) => {
        e.preventDefault();
        submitForm(route("comments.store", post.id), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    // Real-time comments setup
    useEffect(() => {
        if (!window.Echo) return;

        const channel = window.Echo.channel(`post.${post.id}`).listen(
            "CommentCreated",
            (data) => {
                usePage().props.post.comments.unshift(data.comment);
            }
        );

        return () => {
            channel.stopListening("CommentCreated");
        };
    }, [post.id]);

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

                    <section className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <h2 className="text-xl font-semibold mb-4">
                                Comments ({post.comments.length})
                            </h2>

                            {auth?.user ? (
                                <form onSubmit={submitComment} className="mb-6">
                                    <textarea
                                        value={data.content}
                                        onChange={(e) =>
                                            setData("content", e.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        rows="3"
                                        placeholder="Write a comment..."
                                        required
                                    />
                                    <div className="mt-2">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                        >
                                            {processing
                                                ? "Posting..."
                                                : "Post Comment"}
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
                                {post.comments.map((comment) => (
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
