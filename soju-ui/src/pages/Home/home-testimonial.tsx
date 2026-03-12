import { Quote } from 'lucide-react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/shadcn/components/ui/carousel';
import { H4, P } from '@/shadcn/components/ui/typography';

import User1 from '@/assets/images/testimonial/user-1.avif';
import User2 from '@/assets/images/testimonial/user-2.avif';
import User3 from '@/assets/images/testimonial/user-3.webp';

const testimonial = [
  {
    img: User1,
    name: 'Vinh Râu',
    review:
      'Tôi đã ghé quán vào cuối tuần và thật sự ấn tượng với không gian ấm cúng và phục vụ cực kỳ thân thiện. Món ăn được trình bày đẹp mắt, nêm nếm vừa miệng – ngon xuất sắc! Giá cả hợp lý, phù hợp cho cả đi ăn cùng gia đình hoặc bạn bè. Nhất định sẽ quay lại!',
  },
  {
    img: User2,
    name: 'Nguyễn Thị Hồng An',
    review:
      'Tôi biết đến quán qua lời giới thiệu của bạn bè và thực sự không thất vọng chút nào. Từ cách phục vụ chuyên nghiệp, tận tình đến hương vị món ăn đều khiến tôi hài lòng. Các món ăn rất đáng thử – chuẩn vị và nguyên liệu tươi ngon. Rất thích không khí dễ chịu ở đây, vừa ăn ngon lại vừa thư giãn. Highly recommend!',
  },
  {
    img: User3,
    name: 'Lê Minh Tuấn',
    review:
      'Lần đầu đến quán nhưng cảm giác như đã quen từ lâu. Nhân viên cực kỳ dễ thương, phục vụ nhanh nhẹn. Thực đơn đa dạng, món nào cũng hấp dẫn. Tôi đặc biệt thích món lẩu thái – ăn là ghiền luôn! Không gian sạch sẽ, rộng rãi, phù hợp cả đi một mình hay nhóm đông người. Sẽ giới thiệu cho tất cả bạn bè!',
  },
];

const HomeTestimonial = () => {
  return (
    <div className="testimonial bg-[url('/src/assets/images/testimonial/testimonial-parallax.webp')] bg-fixed bg-no-repeat my-14 py-14">
      <Carousel opts={{ loop: true }} className="w-full">
        <CarouselContent>
          {testimonial.map((item, index) => (
            <CarouselItem key={index + item.name}>
              <div className="container mx-auto">
                <div className="pb-16">
                  <div className="multicolumn-card text-center py-6">
                    <div className="author-img mb-3 relative inline-block">
                      <Quote className="size-9 absolute top-3 -left-2 rounded-full bg-app-primary p-2 text-white" />
                      <img
                        src={item.img}
                        alt="user-1"
                        className="rounded-full border-4 border-app-primary"
                      />
                    </div>
                    <H4 className="text-app-primary text-base tracking-tighter">
                      {item.name}
                    </H4>

                    <P className="mx-auto max-w-screen-lg text-gray-1 text-sm leading-7">
                      {item.review}
                    </P>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="translate-y-0 top-[90%] left-[40%] md:left-[46%] bg-transparent border-none text-white" />
        <CarouselNext className="translate-y-0 top-[90%] right-[40%] md:right-[46%] bg-transparent border-none text-white" />
      </Carousel>
    </div>
  );
};

export default HomeTestimonial;
