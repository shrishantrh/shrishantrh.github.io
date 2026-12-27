import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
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
    <section id="writing" className="section">
      <div className="section-grid">
        <FadeIn>
          <h2 className="section-label">Writing</h2>
        </FadeIn>

        <div className="hairline-list">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 60}>
              <Link
                to={post.slug}
                className="group grid grid-cols-1 md:grid-cols-[120px_1fr] gap-1 md:gap-8 py-7 -mx-4 px-4 rounded-2xl transition-colors duration-300 hover:bg-secondary/70"
              >
                <time className="text-sm text-muted-foreground tabular pt-1">{post.date}</time>
                <div>
                  <h3 className="text-xl md:text-2xl font-medium tracking-[-0.02em] text-foreground">{post.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground max-w-xl">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                    Read
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
