
/**
 * Filters posts based on a search query.
 * @param {*} data - The posts data.
 * @param {*} text - The search query.
 * @returns {Array} - The filtered posts.
 */
function filterPosts(data : Data, text : string) : Post[] {
    const query = text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    if (!query) return [];

    const terms = query.split(/\s+/);

    const posts = data.feed.entry || [];

    return posts.filter((post) => {
        const title = post.title?.$t || "";
        const content =
            post.content?.$t ||
            post.summary?.$t ||
            "";

        const searchableText = `${title} ${content}`
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        return terms.every((term) =>
            searchableText.includes(term)
        );
    });
}

export default filterPosts;
