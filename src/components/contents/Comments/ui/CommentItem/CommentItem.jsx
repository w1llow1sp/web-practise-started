import {COMMENT_ITEM_STYLES as styles} from "./styles.js";

export const CommentItem = ({ comment, onLike, onDelete }) => {

    return (
        <div style={styles.card}>
            <h4>{comment.title}</h4>
            <p>{comment.body}</p>
            <div style={styles.actions}>
                <button
                    onClick={() => onLike(comment.id)}
                    style={{ ...styles.btn, color: comment.isLiked ? 'red' : 'black' }}
                >
                    {comment.isLiked ? '❤ Избранное' : '🤍 В избранное'}
                </button>
                <button onClick={() => onDelete(comment.id)} style={styles.btnDelete}>
                    Удалить
                </button>
            </div>
        </div>
    );
};