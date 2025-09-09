import { StarIcon, StarHalfIcon } from "../component/icons";

export const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<StarIcon key={`full-${i}`} />);
  }
  if (hasHalfStar) {
    stars.push(<StarHalfIcon key="half" />);
  }
  return stars;
};
