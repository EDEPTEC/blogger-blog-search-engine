interface Post {
    title: {$t: string},
    content: {type: string , $t: string},
    link: {href: string, rel: string}[],
    author: {name: {$t: string}}[],
    category: {term: string}[],
    published: {$t: string},
    updated: {$t: string},
    summary:{$t: string}
}