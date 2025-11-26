import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPostsService,
  createPostService,
  updatePostService,
} from "@/services/posts.service";
import { Post } from "@/types/postsInterface";

export const usePosts = () => {
  const queryClient = useQueryClient();

  //Obtener Posts
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: getPostsService,
  });

  return {
    posts: postsQuery.data,
    isLoading: postsQuery.isLoading,
  };
};
