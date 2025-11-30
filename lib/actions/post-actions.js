'use server';
import { revalidatePath } from "next/cache";
import { uploadImage } from "../cloudinary";
import { storePost, updatePostLikeStatus } from "../posts";

export const creatPost = async (prevData,formData) => {
    const title = formData.get('title');
    const image = formData.get('image');
    const content = formData.get('content');

    if(!title || title.length < 5) {
      error.title = 'Title is required and should be at least 5 characters long.';
    }
    if(!content || content.length < 10) {
      error.content = 'Content is required and should be at least 10 characters long.';
    }

    if(!image || image.size === 0) {
      error.image = 'Image is required.';
    }

    if(Object.keys(error).length > 0) {
      return error;
    }
    let url = '';
    try{
      url = await uploadImage(image);
      console.log('Image uploaded to Cloudinary:', url);
  
    } catch(err) {
      throw new Error('Failed to create post. Please try again.');
    }
    await storePost({
      title,
      imageUrl: url,
      content,
      userId: 1,
    })
    revalidatePath('/', 'layout');
    redirect('/feed');
  }

export const handleLikeChange = async (postId) => {

    // This function can be implemented to handle like changes if needed
    await updatePostLikeStatus(postId, 2);
    revalidatePath('/', 'layout');
  }