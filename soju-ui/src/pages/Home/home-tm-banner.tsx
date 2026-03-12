import React from 'react';
import SubBanner1 from '@/assets/images/tm-banner/sub-banner-1.webp';
import SubBanner2 from '@/assets/images/tm-banner/sub-banner-2.webp';
import { Button } from '@/shadcn/components/ui/button';

const SubBanner = [
  {
    img: SubBanner1,
    title: 'Ăn vặt',
    subtitle1: 'Gà chiên',
    subtitle2: '& Khoai tây',
  },
  {
    img: SubBanner2,
    title: 'Big Sale!',
    subtitle1: 'Hải sản',
    subtitle2: 'tươi sống',
  },
];

const HomeTmBanner = () => {
  return (
    <section className="px-4 py-6 lg:py-12">
      <div className="tm-banners container mx-auto">
        <div className="sub-banner-banner grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          {SubBanner.map((item, index) => (
            <div key={item.title + index} className="sub-banner relative">
              <div className="rounded overflow-hidden">
                <img
                  src={item.img}
                  alt="sub-banner-1"
                  className="rounded hover:scale-105 transition-all duration-700"
                />
              </div>

              <div className="subbanner-description absolute left-[7%] bottom-[10%]">
                <div className="subbanner-custom">
                  <div className="cms-banner-title-three lg:text-lg">
                    {item.title}
                  </div>
                  <div className="cms-banner-subtitle-three font-medium lg:text-3xl tracking-tight lg:my-5">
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

export default HomeTmBanner;
