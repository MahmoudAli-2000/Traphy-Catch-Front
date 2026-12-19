export interface ICustomTrip {
  id: number;
  arrivalDate: string;
  departureDate: string;
  tourDuration: string;
  accommodationType: string;
  adults12Plus: number;
  children6Plus: number;
  children2Plus: number;
  infants: number;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ICustomTripPage {
  pageIndex: number;
  pageSize: number;
  count: number;
  data: ICustomTrip[];
}
