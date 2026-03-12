import { Button } from '@/shadcn/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/shadcn/components/ui/carousel';

import Banner1 from '@/assets/images/banner/main-banner-1.webp';
import Banner2 from '@/assets/images/banner/main-banner-2.webp';

const HomeCarousel = () => {
  return (
    <Carousel opts={{ loop: true }} className="w-full">
      <CarouselContent>
        <CarouselItem>
          <div className="relative">
            <img src={Banner1} alt="Banner1" />
            <div className="slideshow-text absolute top-[20%] right-[12%] text-white">
              <div className="slideshow__slidetitle hidden lg:block text-xl mb-6">
                Giảm sâu 50%
              </div>
              <div className="slideshow__subheading lg:text-4xl font-medium lg:mb-2">
                Thực phẩm tươi sống
              </div>
              <div className="slideshow__subtitle lg:text-4xl font-medium">
                đến tận bàn
              </div>
              <Button className="bg-app-primary lg:text-xl lg:py-3 lg:px-7 mt-2 lg:mt-12">
                ĐẶT NGAY
              </Button>
            </div>
          </div>
        </CarouselItem>

        <CarouselItem>
          <div className="relative">
            <img src={Banner2} alt="Banner2" />
            <div className="slideshow-text absolute top-[20%] right-[15%]">
              <div className="slideshow__slidetitle hidden lg:block text-xl mb-6">
                Giảm sâu 50%
              </div>
              <div className="slideshow__subheading lg:text-4xl font-medium lg:mb-2">
                Các món cơm
              </div>
              <div className="slideshow__subtitle lg:text-4xl font-medium">
                và chiên
              </div>
              <Button className="bg-app-primary lg:text-xl lg:py-3 lg:px-7 mt-2 lg:mt-12">
                ĐẶT NGAY
              </Button>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious className="left-4 lg:left-14 bg-app-primary text-white size-10" />
      <CarouselNext className="right-4 lg:right-14 bg-app-primary text-white size-10" />
    </Carousel>
  );
};

export default HomeCarousel;
