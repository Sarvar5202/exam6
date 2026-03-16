const BLOGS = [
  {
    id: 1,
    title: 'Cactus & Succulent Care Tips',
    desc: 'Cacti and succulents are still quite popular, so we thought a dedicated post was in order.',
    img: '/images/blog_1.jpg',
    date: 'Sep 12, 2024',
  },
  {
    id: 2,
    title: 'Top 10 Succulents for Your Home',
    desc: 'Beautiful and low-maintenance, succulents are perfect for brightening up any living space.',
    img: '/images/blog_2.jpg',
    date: 'Sep 08, 2024',
  },
  {
    id: 3,
    title: 'Cacti & Succulent Care Tips',
    desc: 'Cacti are one of the most popular houseplants. Learn how to keep them happy.',
    img: '/images/blog_3.jpg',
    date: 'Aug 30, 2024',
  },
  {
    id: 4,
    title: 'Best Houseplants Room by Room',
    desc: 'Discover which plants work best in your bedroom, living room, kitchen and more.',
    img: '/images/blog_4.jpg',
    date: 'Aug 22, 2024',
  },
]

export default function BlogSection() {
  return (
    <section className="mt-16">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-gray-800">Our Blog Posts</h2>
        <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {BLOGS.map(blog => (
          <article key={blog.id} className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl mb-3 bg-[#F5F5F5]">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-36 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="text-[10px] text-gray-400 mb-1">{blog.date}</p>
            <h4 className="font-bold text-sm text-gray-800 group-hover:text-primary transition-colors leading-snug mb-1">
              {blog.title}
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{blog.desc}</p>
            <button className="text-xs text-primary font-bold mt-2 hover:underline">Read More →</button>
          </article>
        ))}
      </div>
    </section>
  )
}
