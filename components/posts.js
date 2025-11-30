"use client"

import { formatDate } from '@/lib/format';
import LikeButton from './like-icon';
import { handleLikeChange } from '@/lib/actions/post-actions';
import { useOptimistic } from 'react';

function Post({ post, action }) {
  return (
    <article className="post">
      <div className="post-image">
        <img src={post.image} alt={post.title} />
      </div>
      <div className="post-content">
        <header>
          <div>
            <h2>{post.title}</h2>
            <p>
              Shared by {post.userFirstName} on{' '}
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt)}
              </time>
            </p>
          </div>
          <div>
            <form action={action.bind(null, post?.id)} className={post.isLiked ? 'liked' : ''}>
              <LikeButton />
            </form>
          </div>
        </header>
        <p>{post.content}</p>
      </div>
    </article>
  );
}

export default function Posts({ posts }) {

  const [optimisticPosts, updatePostsOptimistically] = useOptimistic(posts, (prevPosts, postId) => {
    const postIndex = prevPosts.findIndex((post) => post.id === postId);
    if (postIndex === -1) return prevPosts;
    const updatedPosts = [...prevPosts];
    const postToUpdate = updatedPosts[postIndex];
    updatedPosts[postIndex] = {
      ...postToUpdate,
      isLiked: !postToUpdate.isLiked,
      likes: postToUpdate.isLiked ? postToUpdate.likes - 1 : postToUpdate.likes + 1,
    };
    return updatedPosts;
  });

  if (!optimisticPosts || optimisticPosts.length === 0) {
    return <p>There are no posts yet. Maybe start sharing some?</p>;
  }

  const updatedPosts = async (postId) => {
    updatePostsOptimistically(postId);
    await handleLikeChange(postId);
  }

  return (
    <ul className="posts">
      {optimisticPosts.map((post) => (
        <li key={post.id}>
          <Post post={post} action={updatedPosts}/>
        </li>
      ))}
    </ul>
  );
}
