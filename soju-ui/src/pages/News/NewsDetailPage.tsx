import { Link, useParams } from 'react-router-dom';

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
import React from 'react';
import { newsData } from './newsData';

const defaultNewsValue = {
  url: '',
  image: '',
  title: '',
  date: '',
  description1: '',
  description2: '',
  description3: '',
};

const NewsDetailPage = () => {
  const { newsId } = useParams();

  const news = newsData.find((n) => n.url === newsId) || defaultNewsValue;
  const { image, title, date, description1, description2, description3 } = news;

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
              <BreadcrumbLink asChild>
                <Link to={PATHNAMES.NEWS}>Tin tức</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>|</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <H2 className="breadcrumb_title text-4xl">{title}</H2>
      </div>

      <div className="container mx-auto px-4">
        <header className="mb-5">
          <span className="text-app-primary font-semibold text-sm">{date}</span>

          <H4 className="font-semibold">{title}</H4>
        </header>

        <img
          src={image}
          alt={title}
          loading="lazy"
          className="rounded max-w-5xl mx-auto"
        />

        <div className="py-4 md:py-5 mt-4">
          <p className="text-gray-2 mb-2">{description1}</p>
          <p className="text-gray-2 mb-2">{description2}</p>
          <p className="text-gray-2">{description3}</p>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
