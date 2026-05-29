import React from 'react'
import { useGetPostsQuery } from '../services/posts'

function Posts() {

    const {data, isLoading, isError} = useGetPostsQuery();

    if(isLoading) return <p>Loading....</p>

    if(isError) return <p>Error while loading data</p>


    // DUMMY FUNCTION TO ADD A POST
    // const handleAddPost = async (e) => {
    //     e.preventDefault();
    //     if (!title || !body) return;

    //     try {
    //         // Trigger function ko call kiya aur data pass kiya
    //         await addPost({ title, body, userId: 1 }).unwrap();
    //         setTitle('');
    //         setBody('');
    //         alert('Post added successfully! (JSONPlaceholder fake API hai, par network tab check karein)');
    //     } catch (err) {
    //         console.error('Failed to add post: ', err);
    //     }
    // };

  return (
    <div>
        { JSON.stringify(data) }
    </div>
  )
}

export default Posts
