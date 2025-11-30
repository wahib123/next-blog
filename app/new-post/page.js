import FormSubmit from "@/components/form-submit";
import PostForm from "@/components/post-form";
import { uploadImage } from "@/lib/cloudinary";
import { storePost, updatePostLikeStatus } from "@/lib/posts";
import { redirect } from "next/navigation";

export default function NewPostPage() {

  const error = {}

  return (
    <>
      <h1>Create a new post</h1>
      <PostForm error={error}/>
    </>
  );
}
