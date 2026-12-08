import { Placeholder } from './Placeholder';
import { kindLabel, type PostCard } from '../../lib/news-shared';

interface Props { post: PostCard; href: string; big?: boolean; headingLevel?: 'h2' | 'h3' }

/** Article / ledekollig card, used on the home page and on /nuus. */
export function NewsCard({ post, href, big = false, headingLevel: H = 'h3' }: Props) {
  return (
    <article className={big ? 'story story--big' : 'story'}>
      <a className="story__img" href={href} tabIndex={-1} aria-hidden="true">
        {post.image
          ? <img src={post.image} alt="" loading="lazy" decoding="async" />
          : <Placeholder>foto</Placeholder>}
      </a>
      <div className="story__txt">
        <div className="eyebrow">{kindLabel[post.kind]}{post.pillar ? ` · ${post.pillar}` : ''}</div>
        <H className="story__t"><a href={href}>{post.title}</a></H>
        <p className="story__p">{post.excerpt}</p>
        <time className="story__d" dateTime={post.date}>{post.dateLabel}</time>
      </div>
    </article>
  );
}
