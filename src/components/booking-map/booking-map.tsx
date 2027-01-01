type BookingMapProps = {
  address: string;
};

function BookingMap({address}: BookingMapProps) {
  return (
    <div className="page-content__item">
      <div className="booking-map">
        <div className="map">
          <div className="map__container" />
        </div>
        <p className="booking-map__address">{address}</p>
      </div>
    </div>
  );
}

export default BookingMap;
