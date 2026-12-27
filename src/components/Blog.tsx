import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Eyebrow from "./Eyebrow";
import FadeIn from "./FadeIn";

const posts = [
  {
    title: "You Are What You Won't Do",
    excerpt:
      "I just finished freshman year. I have basically no professional reputation yet. So when someone starts talking about protecting your personal brand, my first instinct is to tune out a little.",
    date: "May 2026",
    slug: "/blog/you-are-what-you-wont-do",
  },
  {
    title: "The Infrastructure No One Talks About",
    excerpt:
      "Most people think building a startup means having a great idea. I used to think that too, until I started actually building one.",
    date: "Apr 2026",
    slug: "/blog/the-infrastructure-no-one-talks-about",
  },
];

const Blog = () => {
  return (
    <section id="writing" className="container-narrow py-24 md:py-32 border-t border-border">
      <FadeIn>
        <Eyebrow n="05" className="mb-12">
          Writing
        </Eyebrow>
      </FadeIn>
      <div>
        {posts.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 80}>
            <Link
              to={post.slug}
              className="group grid grid-cols-[3rem_1fr] md:grid-cols-[6rem_1fr_8rem] gap-6 items-baseline py-10 border-t border-border last:border-b"
            >
              <span className="text-sm md:text-base text-muted-foreground tabular">0{i + 1}</span>
              <div>
                <h3 className="text-3xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.05] text-foreground transition-colors duration-300 group-hover:text-muted-foreground">
                  {post.title}
                </h3>
                <p className="mt-4 text-[15px] md:text-base leading-relaxed text-muted-foreground max-w-2xl">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground md:hidden">
                  Read <ArrowRight size={14} />
                </span>
              </div>
              <div className="hidden md:flex flex-col items-end gap-3">
                <time className="text-sm text-muted-foreground tabular">{post.date}</time>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  Read
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Blog;
