import {useCallback, useEffect} from 'react'
import {useForm} from 'react-hook-form'
import {Button, Input, RTE, Select} from '../index.js'
import service from "../../Appwrite/appwriteConfig.js"
import {useNavigate} from 'react-router-dom'
import {useSelector} from 'react-redux'

function Postform({post}) {
    const {register, handleSubmit, watch, setValue, control, getValues} = useForm({
        defaultValues: {
            title: post?.title || '',
            slug: post?.slug || '',
            status: post?.status || 'active',
            content: post?.content || '',}
    })
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.user)

    const submit = async (data) => {
    try {
        if (!userData?.$id) {
            throw new Error("User is not authenticated. Please login again.");
        }

        const file = data.featuredImage?.[0]
            ? await service.uploadFile(data.featuredImage[0])
            : null;

        if (post) {
            if (file) {
                await service.deleteFile(post.featuredImage);
            }

            const updatedPost = await service.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : post.featuredImage,
            });

            if (updatedPost) {
                navigate('/all-posts');
            }
        } else {
            if (!file) {
                throw new Error("Please select a featured image.");
            }

            const newPost = await service.createPost({
                ...data,
                featuredImage: file.$id,
                userId: userData.$id,
            });

            if (newPost) {
                alert("Your post has been published successfully!");
                navigate('/all-posts');
            }
        }
    } catch (error) {
        console.error("Post submission failed:", error);
        alert(error.message || "Something went wrong while publishing.");
    }
};

    const slugTransform = useCallback((value) => {
        if (value && typeof value === 'string'){
            const slug = value.toLowerCase()
            .replace(/ /g, '-')
            .replace(/[^\w-]+/g, '');
            setValue('slug', slug);
            return slug;
        }
        return '';
    })

    useEffect(() => {
        const subscription = watch((value, {name}) => {
            if (name === 'title'){
                slugTransform(value.title, {shouldValidate: true})
            }
        })
        return () => {
            subscription.unsubscribe()
        }
    }, [watch, slugTransform, setValue])
  return (
    <div>
      
<form onSubmit={handleSubmit(submit)} className="flex flex-wrap gap-y-6">

    {/* Left Section: Post Details */}
    <div className="w-full lg:w-2/3 px-2 space-y-5">

        <Input
            label="Title"
            placeholder="Enter post title"
            className="mb-4"
            {...register("title", { required: true })}
        />

        <Input
            label="Slug"
            placeholder="Enter post slug"
            className="mb-4"
            {...register("slug", { required: true })}
            onInput={(e) => {
                setValue("slug", slugTransform(e.currentTarget.value), {
                    shouldValidate: true
                });
            }}
        />

        <div className="text-white">
            <RTE
                label="Content"
                name="content"
                control={control}
                defaultValue={getValues("content")}
            />
        </div>

    </div>

    {/* Right Section: Image & Status */}
    <div className="w-full lg:w-1/3 px-2 space-y-5">

        <Input
            label="Featured Image"
            type="file"
            className="mb-4 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-teal-500/10 file:text-teal-400 file:font-medium hover:file:bg-teal-500/20 file:cursor-pointer"
            accept="image/png, image/jpg, image/jpeg, image/gif"
            {...register("featuredImage", { required: !post })}
        />

        {/* Existing Featured Image */}
        {post && (
            <div className="w-full mb-4 p-3 bg-[#111315] border border-gray-800 rounded-xl">
                <p className="text-sm font-medium text-gray-300 mb-3">
                    Current Featured Image
                </p>

                <img
                    src={service.getFilePreview(post.featuredImage)}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-lg"
                />
            </div>
        )}

        {/* Post Status */}
        <Select
    options={["active", "inactive"]}
    label="Status"
    className="mb-4"
    {...register("status", {
        required: true,
        setValueAs: (value) => value === "active"
    })}
/>

        {/* Submit Button */}
        <Button
            type="submit"
            bgColor="bg-[#090a0c]"
            className={`w-full border border-teal-500/40 hover:bg-teal-600 hover:border-teal-600`}
        >
            {post ? "Update Post" : "Publish Post"}
        </Button>

    </div>

</form>

    </div>
  )
}

export default Postform
