import React from 'react';
import SimpleBurger from '@/assets/svgs/simple-burger.svg';
import TrayWithCover from '@/assets/svgs/tray-with-cover.svg';
import PlateAndUtensils from '@/assets/svgs/plate-and-utensils.svg';

const services = [
  {
    icon: SimpleBurger,
    title: 'Chất lượng tốt nhất',
    subtitle:
      'Chúng tôi cam kết mang đến thực phẩm tươi ngon, an toàn cho sức khỏe.',
  },
  {
    icon: TrayWithCover,
    title: 'Đầu bếp chuyên nghiệp',
    subtitle: 'Đội ngũ đầu bếp giàu kinh nghiệm, sáng tạo trong từng món ăn.',
  },
  {
    icon: PlateAndUtensils,
    title: 'Hương vị tuyệt vời',
    subtitle: 'Thưởng thức các món ăn đa dạng với hương vị khó quên.',
  },
];

const HomeServices = () => {
  return (
    <section className="px-4 py-6 lg:py-12 mt-6 lg:mt-12">
      <div className="services-wrapper container mx-auto">
        <div className="services grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
          {services.map((service, index) => (
            <div
              key={service.title + index}
              className="service-description group transition-colors duration-200"
            >
              <img
                src={service.icon}
                alt="plate-and-utensils"
                className="size-14 mx-auto mb-3"
              />
              <div className="service-title font-semibold text-lg transition-colors duration-200 group-hover:text-app-primary">
                {service.title}
              </div>
              <div className="service-subtitle text-gray-2 pt-3">
                {service.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
