import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import TextInput from "@/Components/TextInput";
import Textarea from "@/Components/Textarea";
import InputError from "@/Components/InputError";

export default function PostEdit({ auth, post }) {
    const { data, setData, put, processing, errors } = useForm({
        title: post.title,
        content: post.content,
        featured_image: null,
        current_image: post.featured_image,
        published: post.published,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("admin.posts.update", post.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Edit Post
                </h2>
            }
        >
            <Head title="Edit Post" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label
                                        className="block text-gray-700 text-sm font-bold mb-2"
                                        htmlFor="title"
                                    >
                                        Title
                                    </label>
                                    <TextInput
                                        id="title"
                                        type="text"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData("title", e.target.value)
                                        }
                                        className="w-full"
                                    />
                                    <InputError message={errors.title} />
                                </div>

                                <div className="mb-4">
                                    <label
                                        className="block text-gray-700 text-sm font-bold mb-2"
                                        htmlFor="content"
                                    >
                                        Content
                                    </label>
                                    <Textarea
                                        id="content"
                                        value={data.content}
                                        onChange={(e) =>
                                            setData("content", e.target.value)
                                        }
                                        className="w-full min-h-[300px]"
                                    />
                                    <InputError message={errors.content} />
                                </div>

                                <div className="mb-4">
                                    <label
                                        className="block text-gray-700 text-sm font-bold mb-2"
                                        htmlFor="featured_image"
                                    >
                                        Featured Image
                                    </label>
                                    {data.current_image && (
                                        <div className="mb-2">
                                            <img
                                                src={`/storage/${data.current_image}`}
                                                alt="Current featured"
                                                className="h-32 object-cover rounded"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setData(
                                                        "current_image",
                                                        null
                                                    );
                                                    setData(
                                                        "featured_image",
                                                        null
                                                    );
                                                }}
                                                className="mt-1 text-sm text-red-600 hover:text-red-900"
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                    <input
                                        id="featured_image"
                                        type="file"
                                        onChange={(e) =>
                                            setData(
                                                "featured_image",
                                                e.target.files[0]
                                            )
                                        }
                                        className="block w-full text-sm text-gray-500
                                        file:mr-4 file:py-2 file:px-4
                                        file:rounded-md file:border-0
                                        file:text-sm file:font-semibold
                                        file:bg-indigo-50 file:text-indigo-700
                                        hover:file:bg-indigo-100"
                                    />
                                    <InputError
                                        message={errors.featured_image}
                                    />
                                </div>

                                <div className="mb-4 flex items-center">
                                    <input
                                        id="published"
                                        type="checkbox"
                                        checked={data.published}
                                        onChange={(e) =>
                                            setData(
                                                "published",
                                                e.target.checked
                                            )
                                        }
                                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                    />
                                    <label
                                        htmlFor="published"
                                        className="ml-2 block text-sm text-gray-900"
                                    >
                                        Publish this post
                                    </label>
                                </div>

                                <div className="flex items-center justify-end mt-4">
                                    <Link
                                        href={route("admin.posts.index")}
                                        className="mr-3 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                                    >
                                        {processing
                                            ? "Updating..."
                                            : "Update Post"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
