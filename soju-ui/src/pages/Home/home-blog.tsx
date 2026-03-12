import { Link } from 'react-router-dom';

import { H2, H4 } from '@/shadcn/components/ui/typography';

import Blog4 from '@/assets/images/blog/blog-4.webp';
import Blog5 from '@/assets/images/blog/blog-5.webp';
import Blog6 from '@/assets/images/blog/blog-6.webp';

const blogs = [
  {
    img: Blog4,
    title: 'Lễ hội ẩm thực biển: Tôm hùm và mực lên ngôi',
    date: '09 Dec, 2025',
    excerpt:
      'Sự kiện ẩm thực biển vừa diễn ra đã thu hút đông đảo thực khách với các món tôm hùm, mực tươi được trình bày tinh tế, tạo nên không khí sôi động và đầy sắc màu.',
    link: 'news/1',
  },
  {
    img: Blog5,
    title: 'Hải sản tươi sống đổ bộ nhà hàng lớn',
    date: '10 Dec, 2025',
    excerpt:
      'Các nhà hàng đồng loạt nhập về nhiều loại cá, nghêu và hải sản tươi sống, mang đến cho thực khách cơ hội thưởng thức những món ăn mới lạ, hấp dẫn trong mùa lễ hội.',
    link: 'news/2',
  },
  {
    img: Blog6,
    title: 'Xu hướng ẩm thực tại các bữa tiệc',
    date: '11 Dec, 2025',
    excerpt:
      'Nhiều đầu bếp nổi tiếng chia sẻ bí quyết chế biến giữ trọn vị ngọt, trở thành món ăn được ưa chuộng trong các sự kiện ẩm thực gần đây.',
    link: 'news/3',
  },
];

const HomeBlog = () => {
  return (
    <section className="special-product px-4 pt-6 lg:pt-12">
      <div className="container mx-auto pb-12 lg:pb-24 border-b border-gray-200">
        <H2 className="text-center mb-6">Tin tức</H2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
          {blogs.map((item, index) => (
            <div key={item.title + index} className="overflow-hidden rounded">
              <Link to={item.link}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded hover:scale-105 transition-all duration-700"
                />
              </Link>

              <div className="blog-info pt-5">
                <Link to={item.link}>
                  <H4 className="article-title hover:text-app-primary line-clamp-1">
                    {item.title}
                  </H4>
                </Link>

                <p className="my-3 text-app-primary text-sm font-semibold">
                  {item.date}
                </p>

                <p className="article-excerpt text-gray-2 line-clamp-2">
                  {item.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBlog;
