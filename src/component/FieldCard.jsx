import { MapMarkerAltIcon } from "./Icons";
import { renderStars } from "../utils/renderStars";

const FieldCard = ({ pitch, onViewDetails }) => {
  // đảm bảo lấy đúng id từ dữ liệu
  const pitchId = pitch.fieldId ?? pitch.id;  

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={pitch.image}
        alt={pitch.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg">{pitch.name}</h3>
        <div className="flex items-center text-yellow-500 my-1">
          {renderStars(pitch.rating)}
          <span className="ml-2 text-gray-600 text-sm">
            ({pitch.reviews} đánh giá)
          </span>
        </div>
        <div className="text-sm text-gray-600 mt-2 space-y-1">
          <div className="flex items-center">
            <MapMarkerAltIcon className="mr-2" />
            <span>{pitch.address}</span>
          </div>
        </div>
        <button
          onClick={() => onViewDetails(pitchId)}
          className="mt-4 w-full bg-emerald-700 text-white py-2 rounded-md hover:bg-emerald-600 transition-colors duration-200"
        >
          XEM CHI TIẾT
        </button>
      </div>
    </div>
  );
};

export default FieldCard;



