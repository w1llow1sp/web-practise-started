import {useCallback, useMemo, useState} from "react";
import {CommentItem} from "./ui/CommentItem/CommentItem.jsx";
import {COMMENT_SECTION_STYLES as styles} from "./styles.js";

const DATA = Array.from({ length: 100}, (_, i) => ({
    id: i + 1,
    title: `Заголовок ${i + 1}`,
    body: `Это текст комментария под номером ${i + 1}. Он содержит случайные слова для теста поиска.`,
    isLiked: false
}));


const Comments = ({ children }) => {
    const [comments, setComments] = useState(DATA);
    const [search, setSearch] = useState('');

    // 2.Фильтрация выполняется только если изменился поиск или сами данные
    const filteredComments = {}

    // 3. Ссылки на функции не меняются при вводе текста в поиск
    const handleLike = (id) => {}

    const handleDelete = (id) => {}


    return (
        <div style={styles.container}>
            <h1>Модерация комментариев</h1>
            <div style={styles.controls}>
                <input
                    placeholder="Поиск по тексту..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.input}
                />
            </div>

            <p>Найдено: {filteredComments.length}</p>

            <div style={styles.list}>
                {filteredComments.map(comment => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        onLike={handleLike}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </div>
    );
}
export default Comments