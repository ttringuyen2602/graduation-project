import HomeBlog from './home-blog';
import HomeBrand from './home-brand';
import HomeCarousel from './home-carousel';
import HomeNewsletter from './home-newsletter';
import HomeServices from './home-services';
import HomeSpecial from './home-special';
import HomeTestimonial from './home-testimonial';
import HomeTmBanner from './home-tm-banner';
import HomeTmBanners from './home-tm-banners';
import HomeTrending from './home-trending';

const Home = () => {
  return (
    <>
      <HomeCarousel />
      <HomeServices />
      <HomeTmBanner />
      <HomeTrending />
      <HomeTestimonial />
      <HomeSpecial />
      <HomeTmBanners />
      <HomeBlog />
      <HomeBrand />
      <HomeNewsletter />
    </>
  );
};

export default Home;
