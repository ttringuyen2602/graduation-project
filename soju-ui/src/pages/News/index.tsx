import { Link } from 'react-router-dom';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shadcn/components/ui/breadcrumb';
import { H2, H4 } from '@/shadcn/components/ui/typography';
import PATHNAMES from '@/util/pathnames';
import { newsData } from './newsData';

const NewsPage = () => {
  return (
    <div className="mb-8">
      <div className="top-column-content bg-gray-4 py-5 mb-10 min-h-32 flex flex-col items-center justify-center gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={PATHNAMES.HOME}>Trang chủ</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>|</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Tin tức</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <H2 className="breadcrumb_title text-4xl">Tin tức</H2>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsData.map(({ url, image, title, date, description2 }, index) => (
          <article key={url + index} className="article-card">
            <div className="rounded overflow-hidden">
              <Link to={url}>
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="rounded transition-all duration-500 hover:scale-110"
                />
              </Link>
            </div>

            <div className="py-4 md:py-5">
              <header className="article-card__header">
                <Link to={url}>
                  <H4 className="text-base mb-2">{title}</H4>
                </Link>
                <span className="text-app-primary font-semibold text-sm">
                  {date}
                </span>
              </header>

              <p className="text-sm text-gray-2 mt-2 text-ellipsis line-clamp-2">
                {description2}
              </p>

              <div className="pt-2">
                <Link
                  to={url}
                  className="text-app-primary text-sm font-semibold underline"
                >
                  XEM THÊM
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
