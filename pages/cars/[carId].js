import { useRouter } from "next/router";
import carsData from "../../data/carsData";
function CarDetail() {
  const router = useRouter();
  // console.log(router);
  const { carId } = router.query;
  // console.log(carId);
  const carDetails = carsData[carId - 1];
  // console.log(carDetails);
  return <div></div>;
}

export default CarDetail;
