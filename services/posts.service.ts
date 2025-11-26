import axios from "axios";
import { Post, Comment } from "@/types/postsInterface";

const API_URL = "https://jsonplaceholder.typicode.com";

export const getPostsService = async (): Promise<Post[]> => {
  const response = await axios.get(`${API_URL}/posts?_limit=20`); // Limite de 20
  return response.data;
};

export const getCommentsService = async (
  postId: string
): Promise<Comment[]> => {
  const response = await axios.get(`${API_URL}/posts/${postId}/comments`);
  return response.data;
};

export const createPostService = async (
  post: Omit<Post, "id">
): Promise<Post> => {
  const response = await axios.post(`${API_URL}/posts`, post);
  return response.data;
};

export const updatePostService = async (post: Post): Promise<Post> => {
  const response = await axios.put(`${API_URL}/posts/${post.id}`, post);
  return response.data;
};
