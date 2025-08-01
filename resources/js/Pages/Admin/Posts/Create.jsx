import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import TextInput from "@/Components/TextInput";
import Textarea from "@/Components/Textarea";
import InputError from "@/Components/InputError";

export default function PostCreate({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        content: "",
        featured_image: null,
        published: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("admin.posts.store"));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Create Post
                </h2>
            }
        >
            <Head title="Create Post" />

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
                                        Publish immediately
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
                                            ? "Creating..."
                                            : "Create Post"}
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
