import * as yup from 'yup';

export const initialValue = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  date: null as Date | null,
  time: '',
  cost: 0,
  notes: '',

};

export const validationSchema = yup.object({
  firstName: yup.string().required('First Name is required'),
  lastName: yup.string().required('Last Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  phoneNumber: yup.string().required('Phone Number is required'),
  date: yup.date().nullable().required('Date is required'),
  time: yup.string().required('Time is required'),
  notes: yup.string().optional(),
})