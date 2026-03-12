import React from 'react';
import SubBanner1 from '@/assets/images/tm-banners/cms-banner-1.webp';
import SubBanner2 from '@/assets/images/tm-banners/cms-banner-2.webp';
import SubBanner3 from '@/assets/images/tm-banners/cms-banner-3.webp';

import { Button } from '@/shadcn/components/ui/button';

const SubBanner = [
  {
    img: SubBanner1,
    title: 'Big Sale! Giá hời',
    subtitle1: 'Dinh dưỡng',
    subtitle2: '& Cân bằng',
  },
  {
    img: SubBanner2,
    title: 'Big Sale! Giá hời',
    subtitle1: 'Hải sản',
    subtitle2: 'tươi sống',
  },
  {
    img: SubBanner3,
    title: 'Big Sale! Giá hời',
    subtitle1: 'Thịt nóng',
    subtitle2: 'các loại',
  },
];

const HomeTmBanners = () => {
  return (
    <section className="px-4 py-6 lg:py-14">
      <div className="tm-banners container mx-auto">
        <div className="sub-banner-banner grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          {SubBanner.map((item, index) => (
            <div
              key={item.title + index}
              className={`sub-banner relative ${index === 0 ? 'row-span-2' : ''}`}
            >
              <div className="size-full rounded overflow-hidden">
                <img
                  src={item.img}
                  alt="sub-banner-1"
                  className="size-full rounded hover:scale-105 transition-all duration-700"
                />
              </div>

              <div
                className={`subbanner-description absolute ${index === 0 ? 'bottom-[25%] lg:bottom-[30%]' : 'bottom-[18%] lg:bottom-[12%]'} ${index === 2 ? 'left-[60%]' : 'left-[7%]'}`}
              >
                <div className="subbanner-custom">
                  <div className="cms-banner-title-three lg:text-lg">
                    {item.title}
                  </div>
                  <div
                    className={`cms-banner-subtitle-three font-medium tracking-tight ${index === 0 ? 'lg:text-4xl !leading-7 lg:!leading-[45px] my-4 lg:my-8' : 'lg:text-3xl lg:my-4'}`}
                  >
                    {item.subtitle1}
                    <br />
                    {item.subtitle2}
                  </div>
                </div>
                <Button
                  variant="link"
                  className="p-0 underline text-app-primary hover:text-black"
                >
                  ĐẶT NGAY
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeTmBanners;
