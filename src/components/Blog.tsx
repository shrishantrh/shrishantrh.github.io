import { Link } from "react-router-dom";
import Section from "./Section";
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
    date: "April 2026",
    slug: "/blog/the-infrastructure-no-one-talks-about",
  },
];

const Blog = () => (
  <Section id="writing" title="Writing">
    <ul className="space-y-2">
      {posts.map((post, i) => (
        <FadeIn key={post.slug} delay={i * 70}>
        <li>
          <Link to={post.slug} className="group block py-4 -mx-4 px-4 rounded-xl transition-colors duration-300 hover:bg-secondary/80">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[15px] font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                {post.title}
              </h3>
              <time className="text-sm text-muted-foreground shrink-0">{post.date}</time>
            </div>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{post.excerpt}</p>
          </Link>
        </li>
        </FadeIn>
      ))}
    </ul>
  </Section>
);

export default Blog;
