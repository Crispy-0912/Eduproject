const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <p>{post.text}</p>
    </div>
  );
};

export default PostCard;
